import { createContext, useContext, useEffect, useCallback, useState, type ReactNode } from 'react';
import { useSocket, refreshSocketToken } from '@/hooks/useSocket';
import { useAuthStore } from '@/store/authStore';

interface SocketContextType {
  isConnected: boolean;
  emit: (event: string, data?: any) => void;
  on: (event: string, handler: (...args: any[]) => void) => () => void;
  off: (event: string, handler?: (...args: any[]) => void) => void;
}

const SocketContext = createContext<SocketContextType | null>(null);

export function SocketProvider({ children }: { children: ReactNode }) {
  const { isConnected, emit, on, off } = useSocket({ enabled: true });
  const token = useAuthStore((s) => s.accessToken);

  useEffect(() => {
    refreshSocketToken();
  }, [token]);

  return (
    <SocketContext.Provider value={{ isConnected, emit, on, off }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocketContext() {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error('useSocketContext must be used within SocketProvider');
  return ctx;
}
