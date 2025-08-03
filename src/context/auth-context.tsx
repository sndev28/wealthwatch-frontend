import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiClient } from '@/api/client';
import type { User } from '@/api/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName?: string) => Promise<void>;
  logout: (logoutFromAllDevices?: boolean) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user && apiClient.isAuthenticated();

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        if (apiClient.isAuthenticated()) {
          const userData = await apiClient.getCurrentUser();
          setUser(userData);
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error);
        // Clear invalid tokens
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    // Listen for logout events from API client
    const handleLogout = (event: CustomEvent) => {
      console.log('Auth logout event received:', event.detail?.message);
      setUser(null);
    };

    // Listen for API errors
    const handleApiError = (event: CustomEvent) => {
      const { status, message } = event.detail;
      console.error('API Error received:', { status, message });
      
      // Handle authentication errors
      if (status === 401) {
        setUser(null);
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
      }
    };

    window.addEventListener('auth:logout', handleLogout as EventListener);
    window.addEventListener('api:error', handleApiError as EventListener);

    initializeAuth();

    return () => {
      window.removeEventListener('auth:logout', handleLogout as EventListener);
      window.removeEventListener('api:error', handleApiError as EventListener);
    };
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const authData = await apiClient.login({ email, password });
      setUser(authData.user);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (email: string, password: string, displayName?: string) => {
    try {
      const authData = await apiClient.register({ email, password, display_name: displayName });
      setUser(authData.user);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const logout = async (logoutFromAllDevices: boolean = false) => {
    try {
      await apiClient.logout(logoutFromAllDevices);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem('auth_token');
      localStorage.removeItem('refresh_token');
    }
  };

  const refreshUser = async () => {
    try {
      if (apiClient.isAuthenticated()) {
        const userData = await apiClient.getCurrentUser();
        setUser(userData);
      }
    } catch (error) {
      console.error('Failed to refresh user:', error);
      // If we can't refresh the user, they might be logged out
      setUser(null);
      localStorage.removeItem('auth_token');
      localStorage.removeItem('refresh_token');
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};