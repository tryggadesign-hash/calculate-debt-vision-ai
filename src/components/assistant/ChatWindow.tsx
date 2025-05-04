
import React from 'react';
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Message } from '@/types/assistant';
import MessagesList from './MessagesList';
import MessageInput from './MessageInput';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (message: string) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading, onSendMessage }) => {
  return (
    <Card className="flex flex-col h-[600px]">
      <div className="px-4 py-3 border-b">
        <Tabs defaultValue="chat">
          <TabsList>
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      <MessagesList messages={messages} isLoading={isLoading} />
      
      <div className="border-t p-4">
        <MessageInput onSendMessage={onSendMessage} disabled={isLoading} />
      </div>
    </Card>
  );
};

export default ChatWindow;
