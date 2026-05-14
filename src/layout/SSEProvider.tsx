// src/components/SSE/SSEProvider.tsx
import React, { createContext, useContext, ReactNode } from 'react';
import { useSSE } from '../utils/hooks';
import { SSEContextValue } from '../utils/sseType';

const SSEContext = createContext<SSEContextValue | null>(null);

interface SSEProviderProps {
  children: ReactNode;
  options?: {
    channel?: string;
    autoConnect?: boolean;
    reconnectInterval?: number;
  };
}

export const SSEProvider: React.FC<SSEProviderProps> = ({ 
  children, 
  options = {
    channel: 'global-events',
    autoConnect: true,
    reconnectInterval: 3000
  }
}) => {
  const sse = useSSE();
  
  return (
    <SSEContext.Provider value={sse}>
      {children}
    </SSEContext.Provider>
  );
};

export const useSSEContext = () => {
  const context = useContext(SSEContext);
  if (!context) {
    throw new Error('useSSEContext must be used within a SSEProvider');
  }
  return context;
};