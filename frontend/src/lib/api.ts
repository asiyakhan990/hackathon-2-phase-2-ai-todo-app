import { Task } from './types';

// API client for connecting to the backend
class ApiClient {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

  // Helper method to get current user ID from Better Auth
  private async getCurrentUserId(): Promise<string> {
    if (typeof window === 'undefined') return 'user123'; // fallback for SSR

    try {
      // Get session from Better Auth
      const session = await authClient.getSession();
      if (session?.user?.id) {
        return session.user.id;
      }
    } catch (error) {
      console.warn('Could not get user ID from Better Auth:', error);
    }

    // Fallback to localStorage if Better Auth session is not available
    const userId = localStorage.getItem('current-user-id');
    return userId || 'user123'; // fallback if no user ID stored
  }

  // Main request method with fallback to mock implementation
  async request(endpoint: string, options: RequestInit = {}) {
    // Get token from Better Auth
    let token = '';
    try {
      const session = await authClient.getSession();
      token = session?.session?.token || '';
    } catch (error) {
      console.warn('Could not get token from Better Auth:', error);
      // Fallback to localStorage if Better Auth session is not available
      token = typeof window !== 'undefined' ? localStorage.getItem('better-auth-token') || '' : '';
    }

    const userId = await this.getCurrentUserId();

    // Check if we can reach the backend
    const useMock = await this.isBackendUnavailable();

    if (useMock) {
      // Use mock implementation
      return this.handleMockRequest(endpoint, options);
    }

    // Use actual API with user ID in path
    const fullEndpoint = `/api/${userId}${endpoint}`;

    const response = await fetch(`${this.baseUrl}${fullEndpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    if (response.status === 401) {
      // Handle unauthorized access
      if (typeof window !== 'undefined') {
        localStorage.removeItem('better-auth-token');
        localStorage.removeItem('current-user-id');
        window.location.href = '/auth/login';
      }
      throw new Error('Unauthorized access');
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  // Check if backend is available
  private async isBackendUnavailable(): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000); // 2 second timeout

      // Try to reach the backend health endpoint
      const response = await fetch(`${this.baseUrl}/health`, {
        method: 'GET',
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      // Return true if backend is not available, false if it is
      return !response.ok;
    } catch (error) {
      // If there's an error connecting, assume backend is unavailable
      return true;
    }
  }

  // Handle mock requests
  private async handleMockRequest(endpoint: string, options: RequestInit = {}) {
    const { method = 'GET', body } = options;

    // Parse the body if it exists
    let parsedBody: any = null;
    if (body && typeof body === 'string') {
      try {
        parsedBody = JSON.parse(body);
      } catch (e) {
        console.error('Error parsing request body:', e);
      }
    }

    // Helper method to get mock tasks from localStorage
    const getMockTasks = (): Task[] => {
      if (typeof window === 'undefined') return [];

      const tasksStr = localStorage.getItem('mock-tasks');
      if (!tasksStr) {
        // Initialize with sample tasks
        const sampleTasks: Task[] = [
          {
            id: '1',
            title: 'Sample Task',
            description: 'This is a sample task to get you started',
            completed: false,
            created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
            updated_at: new Date().toISOString().replace('T', ' ').substring(0, 19).replace('T', ' ').substring(0, 19)
          }
        ];
        localStorage.setItem('mock-tasks', JSON.stringify(sampleTasks));
        return sampleTasks;
      }
      return JSON.parse(tasksStr);
    };

    // Helper method to save mock tasks to localStorage
    const saveMockTasks = (tasks: Task[]): void => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('mock-tasks', JSON.stringify(tasks));
      }
    };

    // Route based on endpoint
    if (endpoint === '/tasks') {
      if (method === 'GET') {
        return { data: getMockTasks() };
      } else if (method === 'POST') {
        const newTask: Task = {
          id: Date.now().toString(),
          title: parsedBody.title,
          description: parsedBody.description,
          completed: false,
          created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
          updated_at: new Date().toISOString().replace('T', ' ').substring(0, 19).replace('T', ' ').substring(0, 19)
        };

        const tasks = getMockTasks();
        tasks.unshift(newTask);
        saveMockTasks(tasks);

        return { data: newTask };
      }
    } else if (endpoint.startsWith('/tasks/') && endpoint.endsWith('/complete')) {
      const parts = endpoint.split('/');
      const taskId = parts[2]; // Extract task ID from /tasks/{id}/complete

      if (method === 'PATCH') {
        const tasks = getMockTasks();
        const taskIndex = tasks.findIndex(t => t.id === taskId);

        if (taskIndex !== -1) {
          tasks[taskIndex] = {
            ...tasks[taskIndex],
            completed: parsedBody.completed,
            updated_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
          };

          saveMockTasks(tasks);
          return { data: tasks[taskIndex] };
        }
      }
    } else if (endpoint.startsWith('/tasks/') && !endpoint.endsWith('/complete')) {
      const parts = endpoint.split('/');
      const taskId = parts[2]; // For /tasks/{id}, the ID is at index 2

      if (method === 'PUT') {
        // Update task
        const tasks = getMockTasks();
        const taskIndex = tasks.findIndex(t => t.id === taskId);

        if (taskIndex !== -1) {
          tasks[taskIndex] = {
            ...tasks[taskIndex],
            ...parsedBody,
            updated_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
          };

          saveMockTasks(tasks);
          return { data: tasks[taskIndex] };
        }
      } else if (method === 'DELETE') {
        // Delete task
        const tasks = getMockTasks();
        const filteredTasks = tasks.filter(t => t.id !== taskId);
        saveMockTasks(filteredTasks);

        return { message: 'Task deleted successfully' };
      }
    } else if (endpoint === '/auth/login') {
      if (method === 'POST') {
        // Mock login - just return a success response with mock user data
        const mockUser = {
          id: 'mock-user-id-' + Date.now(), // Use timestamp to make unique
          name: parsedBody.email.split('@')[0], // Use email prefix as name
          email: parsedBody.email,
          isLoggedIn: true
        };

        if (typeof window !== 'undefined') {
          localStorage.setItem('mock-user', JSON.stringify(mockUser));
          localStorage.setItem('better-auth-token', 'mock-jwt-token-' + Date.now());
          localStorage.setItem('current-user-id', mockUser.id); // Store user ID
          localStorage.setItem('user-email', parsedBody.email); // Store email
          localStorage.setItem('user-name', mockUser.name); // Store name
        }

        return { user: mockUser, token: 'mock-jwt-token-' + Date.now() };
      }
    } else if (endpoint === '/auth/signup') {
      if (method === 'POST') {
        // Mock signup - just return a success response with mock user data
        const mockUser = {
          id: 'mock-user-id-' + Date.now(), // Use timestamp to make unique
          name: parsedBody.name,
          email: parsedBody.email,
          isLoggedIn: true
        };

        if (typeof window !== 'undefined') {
          localStorage.setItem('mock-user', JSON.stringify(mockUser));
          localStorage.setItem('better-auth-token', 'mock-jwt-token-' + Date.now());
          localStorage.setItem('current-user-id', mockUser.id); // Store user ID
          localStorage.setItem('user-email', parsedBody.email); // Store email
          localStorage.setItem('user-name', parsedBody.name); // Store name
        }

        return { user: mockUser, token: 'mock-jwt-token-' + Date.now() };
      }
    }

    // Default response if endpoint not handled
    return { message: 'Endpoint not implemented in mock mode' };
  }

  async getTasks(): Promise<{ data?: Task[], message?: string }> {
    return await this.request('/tasks');
  }

  async createTask(taskData: { title: string; description?: string }): Promise<{ data?: Task, message?: string }> {
    return await this.request('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async updateTask(id: string, taskData: Partial<{ title: string; description?: string; completed: boolean }>): Promise<{ data?: Task, message?: string }> {
    return await this.request(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  async deleteTask(id: string): Promise<{ message?: string }> {
    return await this.request(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }

  async toggleComplete(id: string, completed: boolean): Promise<{ data?: Task, message?: string }> {
    return await this.request(`/tasks/${id}/complete`, {
      method: 'PATCH',
      body: JSON.stringify({ completed }),
    });
  }

  async login(credentials: { email: string; password: string }) {
    // Integrate with Better Auth
    try {
      // Call Better Auth's sign-in method
      const result = await authClient.signIn.email({
        email: credentials.email,
        password: credentials.password,
        callbackURL: '/dashboard',
      });

      if (result?.error) {
        throw new Error(result.error.message || 'Login failed');
      }

      // Get session data after successful login
      const session = await authClient.getSession();

      if (session?.user) {
        // Store user info for API calls
        if (typeof window !== 'undefined') {
          localStorage.setItem('current-user-id', session.user.id);
          localStorage.setItem('user-email', session.user.email || credentials.email);
          localStorage.setItem('user-name', session.user.name || credentials.email.split('@')[0]);
        }

        return {
          user: {
            id: session.user.id,
            name: session.user.name || credentials.email.split('@')[0],
            email: session.user.email || credentials.email,
            isLoggedIn: true
          },
          token: session.session.token
        };
      }

      // Fallback to original behavior if session is not available
      return this.handleMockRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
    } catch (error) {
      // Fallback to mock if Better Auth is not available
      console.error('Better Auth login failed:', error);
      return this.handleMockRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
    }
  }

  async signup(userData: { name: string; email: string; password: string }) {
    // Integrate with Better Auth
    try {
      // Call Better Auth's sign-up method
      const result = await authClient.signUp({
        email: userData.email,
        password: userData.password,
        name: userData.name,
        callbackURL: '/dashboard',
      });

      if (result?.error) {
        throw new Error(result.error.message || 'Signup failed');
      }

      // Get session data after successful signup
      const session = await authClient.getSession();

      if (session?.user) {
        // Store user info for API calls
        if (typeof window !== 'undefined') {
          localStorage.setItem('current-user-id', session.user.id);
          localStorage.setItem('user-email', session.user.email || userData.email);
          localStorage.setItem('user-name', session.user.name || userData.name);
        }

        return {
          user: {
            id: session.user.id,
            name: session.user.name || userData.name,
            email: session.user.email || userData.email,
            isLoggedIn: true
          },
          token: session.session.token
        };
      }

      // Fallback to original behavior if session is not available
      return this.handleMockRequest('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
    } catch (error) {
      // Fallback to mock if Better Auth is not available
      console.error('Better Auth signup failed:', error);
      return this.handleMockRequest('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
    }
  }
}

export const apiClient = new ApiClient();