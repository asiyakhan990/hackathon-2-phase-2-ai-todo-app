// Mock auth client implementation since better-auth is not available
export const auth = {
  signIn: {
    email: async (credentials: { email: string; password: string }) => {
      // Simulate API call
      return {
        user: {
          id: 'mock-user-id',
          name: 'Mock User',
          email: credentials.email,
        },
        session: {
          token: 'mock-session-token',
        }
      };
    },
  },
  signOut: async () => {
    // Simulate signing out
    localStorage.removeItem('better-auth-token');
    return {};
  },
  getSession: async () => {
    // Simulate getting session
    const token = localStorage.getItem('better-auth-token');
    if (token) {
      return {
        user: {
          id: 'mock-user-id',
          name: 'Mock User',
          email: 'user@example.com',
        },
        session: {
          token,
        }
      };
    }
    return null;
  },
};