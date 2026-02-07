import { createAuthClient } from 'better-auth/client';

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 'http://localhost:3000',
  fetchOptions: {
    // Add any additional fetch options here
  }
});

export const { signIn, signUp, signOut, useSession } = authClient;

// Export a method to get session programmatically (outside of React components)
export const getSession = async () => {
  // Use the internal session store or make an API call to verify session
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 'http://localhost:3000'}/api/auth/get-session`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      return data.session || null;
    }
    return null;
  } catch (error) {
    console.error('Error getting session:', error);
    return null;
  }
};