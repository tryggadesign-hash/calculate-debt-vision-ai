
import React from 'react';
import { Message } from '@/types/assistant';
import MessageItem from './MessageItem';
import TypingIndicator from './TypingIndicator';

interface MessagesListProps {
  messages: Message[];
  isLoading: boolean;
}

const MessagesList: React.FC<MessagesListProps> = ({ messages, isLoading }) => {
  return (
    <div className="flex-grow overflow-y-auto p-4 space-y-4">
      {messages.map(message => (
        <MessageItem key={message.id} message={message} />
      ))}
      
      {isLoading && <TypingIndicator />}
    </div>
  );
};

export default MessagesList;
