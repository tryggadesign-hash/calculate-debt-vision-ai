
import React from 'react';
import { Message } from '@/types/assistant';

interface MessageItemProps {
  message: Message;
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  return (
    <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[75%] rounded-lg p-3 ${
          message.type === 'user'
            ? 'bg-rogo-blue text-white'
            : 'bg-gray-100 text-rogo-text-primary'
        }`}
      >
        <p>{message.text}</p>
        <div className={`text-xs mt-1 ${
          message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
        }`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default MessageItem;
