// src/types/sseTypes.ts
export type SSEClientStatus = 
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'error'
  | 'reconnecting';

export interface SSEEvent {
  id: string;
  eventType: string;
  data: any;
  timestamp: string;
  channel: string;
}

export interface SSEClientOptions {
  channel: string;
  autoConnect?: boolean;
  reconnectInterval?: number;
}

export interface SSEContextValue {
  status: SSEClientStatus;
  events: SSEEvent[];
  connect: (channel?: string) => void;
  disconnect: () => void;
  publish: (eventType: string, data: any, options?: {
    channel?: string;
    userId?: string;
  }) => Promise<void>;
  clearEvents: () => void;
  currentChannel: string;
}