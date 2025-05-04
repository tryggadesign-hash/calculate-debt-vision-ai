
import React, { useState } from 'react';
import SuggestedTopics from '@/components/assistant/SuggestedTopics';
import ChatWindow from '@/components/assistant/ChatWindow';
import { Message } from '@/types/assistant';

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
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSendMessage = (inputMessage: string) => {
    if (!inputMessage.trim()) return;
    
    // Add user message
    const newUserMessage: Message = {
      id: Date.now(),
      type: 'user',
      text: inputMessage,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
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
  
  const handleTopicSelect = (topic: string) => {
    handleSendMessage(topic);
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
          <SuggestedTopics onTopicSelect={handleTopicSelect} />
        </div>
        
        <div className="lg:col-span-3">
          <ChatWindow 
            messages={messages}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
};

export default Assistant;
