'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Types
export interface FinancialData {
  salary: number;
  budget: number;
  spending: number;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: string;
}

interface AppContextType {
  financialData: FinancialData;
  messages: Message[];
  updateFinancialData: (data: Partial<FinancialData>) => void;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  clearMessages: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Storage keys
const STORAGE_KEYS = {
  FINANCIAL_DATA: 'fincoach_financial_data',
  MESSAGES: 'fincoach_messages',
};

// Default financial data
const defaultFinancialData: FinancialData = {
  salary: 5000,
  budget: 3000,
  spending: 1500,
};

/**
 * App Context Provider
 * Manages global state for financial data and conversation history
 */
export function AppProvider({ children }: { children: ReactNode }) {
  const [financialData, setFinancialData] = useState<FinancialData>(defaultFinancialData);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        // Load financial data
        const savedFinancialData = localStorage.getItem(STORAGE_KEYS.FINANCIAL_DATA);
        if (savedFinancialData) {
          setFinancialData(JSON.parse(savedFinancialData));
        }

        // Load messages
        const savedMessages = localStorage.getItem(STORAGE_KEYS.MESSAGES);
        if (savedMessages) {
          setMessages(JSON.parse(savedMessages));
        }
      } catch (error) {
        console.error('Error loading data from localStorage:', error);
      } finally {
        setIsLoaded(true);
      }
    }
  }, []);

  // Save financial data to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded && typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.FINANCIAL_DATA, JSON.stringify(financialData));
      } catch (error) {
        console.error('Error saving financial data to localStorage:', error);
      }
    }
  }, [financialData, isLoaded]);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (isLoaded && typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
      } catch (error) {
        console.error('Error saving messages to localStorage:', error);
      }
    }
  }, [messages, isLoaded]);

  const updateFinancialData = (data: Partial<FinancialData>) => {
    setFinancialData((prev) => ({ ...prev, ...data }));
  };

  const addMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const clearMessages = () => {
    setMessages([]);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEYS.MESSAGES);
    }
  };

  return (
    <AppContext.Provider
      value={{
        financialData,
        messages,
        updateFinancialData,
        addMessage,
        clearMessages,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

/**
 * Hook to use App Context
 */
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}




