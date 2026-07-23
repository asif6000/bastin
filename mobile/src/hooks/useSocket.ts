import { useEffect, useRef, useCallback, useState } from 'react';
import { WS_URL } from '../utils/constants';
import { useAuthStore } from '../store/authStore';

type MessageHandler = (data: unknown) => void;

interface SocketState {
  isConnected: boolean;
  lastMessage: unknown | null;
}

export const useSocket = () => {
  const ws = useRef<WebSocket | null>(null);
  const accessToken = useAuthStore((s) => s.accessToken);
  const handlers = useRef<Map<string, MessageHandler[]>>(new Map());
  const [state, setState] = useState<SocketState>({
    isConnected: false,
    lastMessage: null,
  });

  const connect = useCallback(() => {
    if (!accessToken) return;
    if (ws.current?.readyState === WebSocket.OPEN) return;

    try {
      const socket = new WebSocket(`${WS_URL}?token=${accessToken}`);
      ws.current = socket;

      socket.onopen = () => {
        setState((prev) => ({ ...prev, isConnected: true }));
      };

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          setState((prev) => ({ ...prev, lastMessage: data }));

          const eventType = data.type || 'message';
          const eventHandlers = handlers.current.get(eventType);
          if (eventHandlers) {
            eventHandlers.forEach((handler) => handler(data));
          }
        } catch {
          // ignore parse errors
        }
      };

      socket.onerror = () => {
        setState((prev) => ({ ...prev, isConnected: false }));
      };

      socket.onclose = () => {
        setState((prev) => ({ ...prev, isConnected: false }));
        setTimeout(() => connect(), 5000);
      };
    } catch {
      // connection failed
    }
  }, [accessToken]);

  const disconnect = useCallback(() => {
    if (ws.current) {
      ws.current.close();
      ws.current = null;
    }
    setState({ isConnected: false, lastMessage: null });
  }, []);

  const send = useCallback((data: unknown) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(data));
    }
  }, []);

  const on = useCallback((event: string, handler: MessageHandler) => {
    const existing = handlers.current.get(event) || [];
    existing.push(handler);
    handlers.current.set(event, existing);

    return () => {
      const updated = (handlers.current.get(event) || []).filter(
        (h) => h !== handler
      );
      if (updated.length === 0) {
        handlers.current.delete(event);
      } else {
        handlers.current.set(event, updated);
      }
    };
  }, []);

  const off = useCallback((event: string) => {
    handlers.current.delete(event);
  }, []);

  useEffect(() => {
    if (accessToken) {
      connect();
    }
    return () => disconnect();
  }, [accessToken, connect, disconnect]);

  return {
    ...state,
    connect,
    disconnect,
    send,
    on,
    off,
  };
};