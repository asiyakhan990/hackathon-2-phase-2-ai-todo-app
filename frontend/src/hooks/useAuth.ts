'use client';

import { useState, useEffect } from 'react';
import { User } from '@/lib/types';
import { apiClient } from '@/lib/api';
import { signIn, signUp, signOut, useSession, getSession } from '@/lib/better-auth-client';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    // Check for existing session on component mount
    const checkSession = async () => {
      try {
        // Try to get session from Better Auth
        const session = await getSession();

        if (session?.user) {
          // Session exists, set user data from Better Auth
          const userData: User = {
            id: session.user.id,
            name: session.user.name || session.user.email?.split('@')[0] || 'User',
            email: session.user.email || 'user@example.com',
            isLoggedIn: true,
          };

          setAuthState({
            user: userData,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } else {
          // No session found, try fallback to localStorage
          const token = localStorage.getItem('better-auth-token');
          const userId = localStorage.getItem('current-user-id');

          if (token && userId) {
            // Try to get user info from localStorage
            const storedUser = localStorage.getItem('mock-user');
            let user: User;

            if (storedUser) {
              user = JSON.parse(storedUser);
            } else {
              // Construct user from available info
              const email = localStorage.getItem('user-email') || 'user@example.com';
              user = {
                id: userId,
                name: localStorage.getItem('user-name') || 'User',
                email,
                isLoggedIn: true,
              };
            }

            setAuthState({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            setAuthState({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
            });
          }
        }
      } catch (error) {
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: 'Failed to verify session',
        });
      }
    };

    // Listen for storage changes to update auth state when login/logout happens in another tab/window
    const handleStorageChange = () => {
      checkSession();
    };

    window.addEventListener('storage', handleStorageChange);

    // Initial check
    checkSession();

    // Cleanup listener
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const login = async (email: string, password: string) => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // Use Better Auth's signIn function
      const result = await signIn['email']({
        email,
        password,
        callbackURL: '/dashboard', // Redirect to dashboard after login
      });

      if (result?.error) {
        throw new Error(result.error.message || 'Login failed');
      }

      // Get session data after successful login using Better Auth client
      const session = await authClient.getSession();

      if (session?.user) {
        const userData: User = {
          id: session.user.id,
          name: session.user.name || email.split('@')[0],
          email: session.user.email || email,
          isLoggedIn: true,
        };

        setAuthState({
          user: userData,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } else {
        // Fallback: construct user from email if session fetch fails
        const userData: User = {
          id: 'fallback-user-id',
          name: email.split('@')[0],
          email,
          isLoggedIn: true,
        };

        setAuthState({
          user: userData,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      }
    } catch (error) {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      });
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // Use Better Auth's signUp function
      const result = await signUp({
        email,
        password,
        name,
        callbackURL: '/dashboard', // Redirect to dashboard after signup
      });

      if (result?.error) {
        throw new Error(result.error.message || 'Signup failed');
      }

      // Get session data after successful signup using Better Auth client
      const session = await authClient.getSession();

      if (session?.user) {
        const userData: User = {
          id: session.user.id,
          name: session.user.name || name,
          email: session.user.email || email,
          isLoggedIn: true,
        };

        setAuthState({
          user: userData,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } else {
        // Fallback: construct user from provided data if session fetch fails
        const userData: User = {
          id: 'fallback-user-id',
          name,
          email,
          isLoggedIn: true,
        };

        setAuthState({
          user: userData,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      }
    } catch (error) {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Signup failed',
      });
    }
  };

  const logout = async () => {
    try {
      // Use Better Auth's signOut function
      await signOut({
        callbackURL: '/login', // Redirect to login after logout
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Also clear local state
      localStorage.removeItem('better-auth-token');
      localStorage.removeItem('current-user-id');
      localStorage.removeItem('mock-user');
      localStorage.removeItem('user-email');
      localStorage.removeItem('user-name');
      localStorage.removeItem('mock-tasks');

      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    }
  };

  const refreshAuth = async () => {
    try {
      // Try to get session from Better Auth first
      const session = await authClient.getSession();

      if (session?.user) {
        // Session exists, set user data from Better Auth
        const userData: User = {
          id: session.user.id,
          name: session.user.name || session.user.email?.split('@')[0] || 'User',
          email: session.user.email || 'user@example.com',
          isLoggedIn: true,
        };

        setAuthState({
          user: userData,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } else {
        // Fallback to localStorage
        const token = localStorage.getItem('better-auth-token');
        const userId = localStorage.getItem('current-user-id');

        if (token && userId) {
          const storedUser = localStorage.getItem('mock-user');
          let user: User;

          if (storedUser) {
            user = JSON.parse(storedUser);
          } else {
            const email = localStorage.getItem('user-email') || 'user@example.com';
            user = {
              id: userId,
              name: localStorage.getItem('user-name') || 'User',
              email,
              isLoggedIn: true,
            };
          }

          setAuthState({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } else {
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        }
      }
    } catch (error) {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: 'Failed to refresh auth',
      });
    }
  };

  return {
    ...authState,
    login,
    signup,
    logout,
    refreshAuth,
  };
};