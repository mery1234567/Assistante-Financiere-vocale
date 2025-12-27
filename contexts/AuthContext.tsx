'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// User type
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Storage keys
const STORAGE_KEYS = {
  USER: 'fincoach_user',
  USERS: 'fincoach_users', // Store all users for demo
};

/**
 * Auth Context Provider
 * Manages authentication state
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error('Error loading user from localStorage:', error);
      } finally {
        setIsLoading(false);
      }
    }
  }, []);

  /**
   * Get all users from storage
   */
  const getUsers = (): Array<{ email: string; password: string; user: User }> => {
    if (typeof window === 'undefined') return [];
    try {
      const users = localStorage.getItem(STORAGE_KEYS.USERS);
      return users ? JSON.parse(users) : [];
    } catch {
      return [];
    }
  };

  /**
   * Save users to storage
   */
  const saveUsers = (users: Array<{ email: string; password: string; user: User }>) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
  };

  /**
   * Login function
   */
  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const users = getUsers();
      const userData = users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!userData) {
        return { success: false, error: 'User not found. Please sign up first.' };
      }

      if (userData.password !== password) {
        return { success: false, error: 'Incorrect password. Please try again.' };
      }

      // Set user as logged in
      setUser(userData.user);
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData.user));
      }

      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'An error occurred during login.' };
    }
  };

  /**
   * Signup function
   */
  const signup = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Validate input
      if (!name || !email || !password) {
        return { success: false, error: 'All fields are required.' };
      }

      if (password.length < 6) {
        return { success: false, error: 'Password must be at least 6 characters long.' };
      }

      if (!email.includes('@')) {
        return { success: false, error: 'Please enter a valid email address.' };
      }

      const users = getUsers();
      
      // Check if user already exists
      if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: 'An account with this email already exists.' };
      }

      // Create new user
      const newUser: User = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        email: email.toLowerCase(),
        name: name.trim(),
        createdAt: new Date().toISOString(),
      };

      // Save user to users list
      users.push({ email: email.toLowerCase(), password, user: newUser });
      saveUsers(users);

      // Set user as logged in
      setUser(newUser);
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
      }

      return { success: true };
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: 'An error occurred during signup.' };
    }
  };

  /**
   * Logout function
   */
  const logout = () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to use Auth Context
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}



