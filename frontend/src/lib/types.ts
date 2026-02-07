export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

export interface FormState {
  isValid: boolean;
  errors: Record<string, string>;
  isSubmitting: boolean;
  submitSuccess?: boolean;
  submitError?: string;
}

export interface TaskListState {
  tasks: Task[];
  isLoading: boolean;
  error?: string;
  hasLoaded: boolean;
}

export interface AuthState {
  user?: User;
  isAuthenticated: boolean;
  isLoading: boolean;
  error?: string;
  token?: string;
}