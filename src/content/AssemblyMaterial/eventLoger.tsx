// src/components/SSE/EventLogger.tsx
import React from 'react';
import { useSSEContext } from '../../layout/SSEProvider';

const EventLogger: React.FC = () => {
  const { events, status, clearEvents, disconnect, connect, currentChannel } = useSSEContext();
  
  // 获取数值数据用于图表
  const getNumericData = (data: any): number[] | null => {
    if (typeof data === 'number') return [data];
    if (Array.isArray(data) && data.every(item => typeof item === 'number')) return data;
    if (typeof data === 'object' && data.value) {
      return Array.isArray(data.value) ? data.value : [data.value];
    }
    return null;
  };
  
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-lg font-bold text-gray-800">事件日志</h2>
        <div className="flex items-center space-x-4">
            111
          <div className="text-sm text-gray-500">频道: {currentChannel}</div>
          <div className="flex space-x-2">
            <button
              onClick={clearEvents}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition"
            >
              清空日志
            </button>
            {status === 'connected' ? (
              <button
                onClick={disconnect}
                className="px-3 py-1 text-sm bg-red-100 hover:bg-red-200 text-red-700 rounded-md transition"
              >
                断开连接
              </button>
            ) : (
              <button
                onClick={() => connect()}
                className="px-3 py-1 text-sm bg-green-100 hover:bg-green-200 text-green-700 rounded-md transition"
              >
                重新连接
              </button>
            )}
          </div>
        </div>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {events.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            没有事件记录。请等待事件或尝试重新连接。
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {[...events].reverse().map((event) => {
              const numericData = getNumericData(event.data);
              
              return (
                <li key={event.id} className="p-4 hover:bg-gray-50 transition">
                  <div className="flex justify-between">
                    <div className="flex items-center space-x-3">
                        222
                      <span className="text-sm text-gray-500">
                        {new Date(event.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="text-sm text-gray-500">
                      {event.channel}
                    </div>
                  </div>
                  
                  <div className="mt-2 flex justify-between">
                    <div className="flex-1">
                      {typeof event.data === 'object' ? (
                        <pre className="text-sm text-gray-700 overflow-x-auto max-w-xl">
                          {JSON.stringify(event.data, null, 2)}
                        </pre>
                      ) : (
                        <p className="text-sm text-gray-700">{event.data}</p>
                      )}
                    </div>
                    
                    {numericData && (
                      <div className="w-24 h-12 ml-4">
                        333
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      
      <div className="p-3 bg-gray-50 text-center text-sm text-gray-500">
        共 {events.length} 个事件 | 最后更新时间: {events.length > 0 ? 
          new Date(events[events.length - 1].timestamp).toLocaleTimeString() : 
          '--:--:--'}
      </div>
    </div>
  );
};

export default EventLogger;