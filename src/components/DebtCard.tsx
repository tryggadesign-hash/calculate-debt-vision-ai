
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from 'lucide-react';

export interface DebtCardProps {
  creditor: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  reference?: string;
  onClick?: () => void;
}

const DebtCard = ({ creditor, amount, dueDate, status, reference, onClick }: DebtCardProps) => {
  const statusDisplay = {
    paid: { text: 'Paid', class: 'bg-green-100 text-rogo-status-paid' },
    pending: { text: 'Pending', class: 'bg-yellow-100 text-rogo-status-pending' },
    overdue: { text: 'Overdue', class: 'bg-red-100 text-rogo-status-overdue' }
  };

  const daysLeft = () => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <Card className="rogo-card overflow-hidden" onClick={onClick}>
      <div className={`h-1 ${status === 'paid' ? 'bg-rogo-status-paid' : status === 'pending' ? 'bg-rogo-status-pending' : 'bg-rogo-status-overdue'}`} />
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium text-rogo-text-primary">{creditor}</h3>
            {reference && <p className="text-xs text-rogo-text-secondary">Ref: {reference}</p>}
          </div>
          <div className="text-right">
            <p className="font-semibold text-lg text-rogo-text-primary">${amount.toFixed(2)}</p>
            <span className={`status-badge ${statusDisplay[status].class}`}>
              {statusDisplay[status].text}
            </span>
          </div>
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <div className="flex items-center space-x-1 text-sm text-rogo-text-secondary">
            <Calendar size={16} />
            <span>{formatDate(dueDate)}</span>
          </div>
          
          {status !== 'paid' && (
            <div className="flex items-center space-x-1 text-sm">
              {daysLeft() > 0 ? (
                <span className="text-rogo-text-secondary">{daysLeft()} days left</span>
              ) : (
                <span className="text-rogo-status-overdue font-medium">{Math.abs(daysLeft())} days overdue</span>
              )}
            </div>
          )}
        </div>
        
        <div className="mt-4 flex space-x-2">
          {status !== 'paid' && (
            <>
              <Button variant="default" size="sm" className="flex-1 bg-rogo-blue hover:bg-blue-600">
                Pay Now
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                Request Extension
              </Button>
            </>
          )}
          
          {status === 'paid' && (
            <Button variant="outline" size="sm" className="flex-1">
              View Details
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default DebtCard;
