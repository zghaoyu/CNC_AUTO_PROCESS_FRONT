import { TypedUseSelectorHook, useDispatch, useSelector, useStore } from "react-redux"
import { AppDispatch, AppStore, RootState } from "../store"
import { SSEClientOptions, SSEClientStatus, SSEContextValue, SSEEvent } from "./sseType"
import { useCallback, useEffect, useState } from "react"
import { publishEvent } from "../api"

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
export const useAppStore: () => AppStore = useStore


export const useSSE = (options: SSEClientOptions = {
    channel: 'global-events',
    autoConnect: true,
    reconnectInterval: 3000
}): SSEContextValue => {
    const [status, setStatus] = useState<SSEClientStatus>('disconnected');
    const [events, setEvents] = useState<SSEEvent[]>([]);
    const [eventSource, setEventSource] = useState<EventSource | null>(null);
    const [currentChannel, setCurrentChannel] = useState(options.channel);
    const [reconnectTimer, setReconnectTimer] = useState<NodeJS.Timeout | null>(null);

    // 格式化 SSE URL
    const formatSSEUrl = useCallback((channel: string) => {
        const url = new URL(`http://localhost:8000/sse/view/sse-stream/`);
        url.searchParams.append('channel', channel);
        return url.toString();
    }, []);

    // 处理接收到的消息
    const handleMessage = useCallback((event: MessageEvent) => {
        try {
            // 忽略心跳消息
            if (event.data.trim() === ':heartbeat') return;

            const parsedEvent = JSON.parse(event.data);

            const newEvent: SSEEvent = {
                id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                eventType: parsedEvent.type || 'message',
                data: parsedEvent.data || {},
                timestamp: new Date().toISOString(),
                channel: currentChannel,
            };

            setEvents(prev => [
                ...prev.slice(-199), // 保留最近200个事件
                newEvent
            ]);
        } catch (error) {
            console.error('SSE message parse error:', error);
        }
    }, [currentChannel]);

    // 连接 SSE
    const connect = useCallback((channel?: string) => {
        // 清除之前的连接
        if (eventSource) {
            eventSource.close();
            setEventSource(null);
        }

        // 清除重连计时器
        if (reconnectTimer) {
            clearTimeout(reconnectTimer);
            setReconnectTimer(null);
        }

        const targetChannel = channel || currentChannel;
        setCurrentChannel(targetChannel);
        setStatus('connecting');

        const url = formatSSEUrl(targetChannel);
        const newEventSource = new EventSource(url, {
            withCredentials: true,
        });

        setEventSource(newEventSource);

        newEventSource.onopen = () => {
            setStatus('connected');
        };

        newEventSource.onmessage = handleMessage;

        newEventSource.onerror = (error) => {
            console.error('SSE connection error:', error);
            setStatus('error');

            // 自动重连
            if (!reconnectTimer) {
                const timer = setTimeout(() => {
                    setStatus('reconnecting');
                    connect(targetChannel);
                }, options.reconnectInterval || 3000);

                setReconnectTimer(timer);
            }
        };
    }, [eventSource, currentChannel, formatSSEUrl, handleMessage, options.reconnectInterval, reconnectTimer]);

    // 断开连接
    const disconnect = useCallback(() => {
        if (eventSource) {
            eventSource.close();
            setEventSource(null);
        }

        if (reconnectTimer) {
            clearTimeout(reconnectTimer);
            setReconnectTimer(null);
        }

        setStatus('disconnected');
    }, [eventSource, reconnectTimer]);

    // 发布事件
    const publish = useCallback(async (
        eventType: string,
        data: any,
        publishOptions?: {
            channel?: string;
            userId?: string;
        }
    ) => {
        try {
            await publishEvent(eventType, data, {
                channel: publishOptions?.channel || currentChannel,
                userId: publishOptions?.userId,
            });
        } catch (error) {
            console.error('Failed to publish event:', error);
            throw error;
        }
    }, [currentChannel]);

    // 清除事件
    const clearEvents = useCallback(() => {
        setEvents([]);
    }, []);

    // 自动连接
    useEffect(() => {
        if (options.autoConnect) {
            connect();
        }

        return () => {
            disconnect();
        };
    }, [connect, disconnect, options.autoConnect]);

    return {
        status,
        events,
        connect,
        disconnect,
        publish,
        clearEvents,
        currentChannel,
    };
};