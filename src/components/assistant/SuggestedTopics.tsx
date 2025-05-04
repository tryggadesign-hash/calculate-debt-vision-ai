
import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface SuggestedTopicsProps {
  onTopicSelect: (topic: string) => void;
}

const SuggestedTopics: React.FC<SuggestedTopicsProps> = ({ onTopicSelect }) => {
  const topics = [
    { text: "Request payment extension", query: "How can I request a payment extension?" },
    { text: "Set up installment payments", query: "How do I set up installment payments?" },
    { text: "Rights with collection notices", query: "What are my rights if I receive a collection notice?" },
    { text: "Prioritize debt payments", query: "How can I prioritize which debts to pay first?" },
    { text: "Unable to pay debt", query: "What happens if I can't pay my debt?" }
  ];

  return (
    <Card className="p-4">
      <h3 className="font-medium text-rogo-text-primary mb-3">Suggested Topics</h3>
      <div className="space-y-2">
        {topics.map((topic, index) => (
          <Button 
            key={index}
            variant="outline" 
            className="w-full justify-start text-left"
            onClick={() => onTopicSelect(topic.query)}
          >
            {topic.text}
          </Button>
        ))}
      </div>
    </Card>
  );
};

export default SuggestedTopics;
