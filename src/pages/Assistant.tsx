
import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Send } from 'lucide-react';

interface Message {
  id: number;
  type: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: 1,
    type: 'assistant',
    text: "Hello! I'm your RoGo AI assistant. I'm here to help you manage your debts and answer any questions you have about your financial situation.",
    timestamp: new Date()
  }
];

const Assistant = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    // Add user message
    const newUserMessage: Message = {
      id: Date.now(),
      type: 'user',
      text: inputMessage,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInputMessage('');
    setIsLoading(true);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponses: Record<string, string> = {
        'help': "I'd be happy to help! I can provide information about your debts, payment options, and answer questions about debt collection processes. What specific information do you need?",
        'extension': "If you need an extension on a payment, I can help you request one. Most creditors will allow a one-time extension of 7-14 days. Which debt would you like to request an extension for?",
        'installments': "Setting up installment payments is a great way to manage larger debts. Most creditors offer installment plans with minimal or no extra fees. Would you like me to show you which of your debts are eligible for installment payments?",
        'legal': "For legal advice regarding debt collection, I can provide general information, but for specific legal counsel, you should consult with a financial advisor or lawyer. Would you like me to provide some general information about your rights in debt collection?",
        'payment': "To make a payment, you can use the Pay Now button on any of your debts. The payment will be processed securely through our system. Would you like me to show you how to set up automatic payments to avoid late fees?",
      };
      
      // Determine which response to use based on keywords in the user's message
      let responseText = "I understand you need help with your debts. Could you provide more details about your question so I can assist you better?";
      
      const lowerCaseMsg = inputMessage.toLowerCase();
      for (const [keyword, response] of Object.entries(aiResponses)) {
        if (lowerCaseMsg.includes(keyword)) {
          responseText = response;
          break;
        }
      }
      
      const newAiMessage: Message = {
        id: Date.now(),
        type: 'assistant',
        text: responseText,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, newAiMessage]);
      setIsLoading(false);
    }, 1000);
  };
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-rogo-text-primary">AI Assistant</h1>
          <p className="text-rogo-text-secondary">Get help with managing your debts</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="p-4">
            <h3 className="font-medium text-rogo-text-primary mb-3">Suggested Topics</h3>
            <div className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start text-left"
                onClick={() => setInputMessage("How can I request a payment extension?")}
              >
                Request payment extension
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start text-left"
                onClick={() => setInputMessage("How do I set up installment payments?")}
              >
                Set up installment payments
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start text-left"
                onClick={() => setInputMessage("What are my rights if I receive a collection notice?")}
              >
                Rights with collection notices
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start text-left"
                onClick={() => setInputMessage("How can I prioritize which debts to pay first?")}
              >
                Prioritize debt payments
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start text-left"
                onClick={() => setInputMessage("What happens if I can't pay my debt?")}
              >
                Unable to pay debt
              </Button>
            </div>
          </Card>
        </div>
        
        <div className="lg:col-span-3">
          <Card className="flex flex-col h-[600px]">
            <div className="px-4 py-3 border-b">
              <Tabs defaultValue="chat">
                <TabsList>
                  <TabsTrigger value="chat">Chat</TabsTrigger>
                  <TabsTrigger value="documents">Documents</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              {messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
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
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-lg p-3">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="border-t p-4">
              <div className="flex space-x-2">
                <Input
                  placeholder="Type your message..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={isLoading}
                  className="flex-grow"
                />
                <Button onClick={handleSendMessage} disabled={!inputMessage.trim() || isLoading}>
                  <Send size={18} />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
