// Simple auth client for our backend API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || "http://localhost:8000";

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

interface AuthResponse {
  access_token: string;
  token_type: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export const authClient = {
  signIn: {
    email: async (credentials: LoginCredentials): Promise<AuthResponse | { error: { message: string } }> => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ detail: 'Login failed' }));
          throw new Error(errorData.detail || 'Login failed');
        }

        const data: AuthResponse = await response.json();

        // Store token in localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('authToken', data.access_token);
          localStorage.setItem('currentUser', JSON.stringify(data.user));
        }

        return data;
      } catch (error: any) {
        return { error: { message: error.message || 'Login failed' } };
      }
    }
  },

  signUp: {
    email: async (credentials: RegisterCredentials): Promise<AuthResponse | { error: { message: string } }> => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
            name: credentials.name,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ detail: 'Registration failed' }));
          throw new Error(errorData.detail || 'Registration failed');
        }

        const data: AuthResponse = await response.json();

        // Store token in localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('authToken', data.access_token);
          localStorage.setItem('currentUser', JSON.stringify(data.user));
        }

        return data;
      } catch (error: any) {
        return { error: { message: error.message || 'Registration failed' } };
      }
    }
  },

  getSession: async () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('authToken');
      const userStr = localStorage.getItem('currentUser');

      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          return {
            user: user,
            session: { token }
          };
        } catch {
          return null;
        }
      }
    }
    return null;
  }
};