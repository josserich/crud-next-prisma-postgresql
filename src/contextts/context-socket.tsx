"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";

type SocketContextType = {
  send: (data: any) => void;
  subscribe: (callback: (data: any) => void) => () => void;
};

export const SocketContext = createContext<SocketContextType | null>(null);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const socketRef = useRef<WebSocket | null>(null);
  const listeners = useRef<((data: any) => void)[]>([]);
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3001");
    socketRef.current = ws;
    ws.onmessage = async (event) => {
      const data = JSON.parse(event.data);
      listeners.current.forEach((cb) => cb(data));
    };
    return () => ws.close();
  }, []);
  const send = (data: any) => {
    const socket = socketRef.current;
    if (!socket) return;
    if (socket.readyState !== WebSocket.OPEN) return;
    socket.send(JSON.stringify(data));
  };
  const subscribe = (callback: (data: any) => void) => {
    listeners.current.push(callback);
    return () => {
      listeners.current = listeners.current.filter((cb) => cb !== callback);
    };
  };
  const values = { send, subscribe };
  return <SocketContext value={values}>{children}</SocketContext>;
};
export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context)
    throw new Error(`use Socket must be used inside Socket Provider`);
  return context;
};
