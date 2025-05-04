
import React, { useState } from 'react';
import DebtCard from '@/components/DebtCard';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from 'lucide-react';

// Mock data
const mockDebts = [
  { id: 1, creditor: 'City Electricity', amount: 142.50, dueDate: '2025-05-10', status: 'pending' as const, reference: 'EL-2023-5698' },
  { id: 2, creditor: 'Student Loan Service', amount: 320.75, dueDate: '2025-05-15', status: 'pending' as const, reference: 'SL-458721' },
  { id: 3, creditor: 'Credit Card Company', amount: 950.00, dueDate: '2025-05-22', status: 'pending' as const, reference: 'CC-789456' },
  { id: 4, creditor: 'Water Utility', amount: 78.25, dueDate: '2025-04-28', status: 'overdue' as const, reference: 'WU-123789' },
  { id: 5, creditor: 'Internet Provider', amount: 59.99, dueDate: '2025-04-30', status: 'overdue' as const, reference: 'IP-654321' },
  { id: 6, creditor: 'Car Loan', amount: 385.50, dueDate: '2025-04-15', status: 'paid' as const, reference: 'CL-987654' },
  { id: 7, creditor: 'Phone Bill', amount: 85.00, dueDate: '2025-04-10', status: 'paid' as const, reference: 'PB-456123' }
];

const Debts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  
  const filteredDebts = mockDebts.filter(debt => {
    // Filter by search term
    if (searchTerm && !debt.creditor.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Filter by tab
    if (activeTab !== 'all' && debt.status !== activeTab) {
      return false;
    }
    
    return true;
  });
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-rogo-text-primary">My Debts</h1>
          <p className="text-rogo-text-secondary">Manage all your debts in one place</p>
        </div>
        <Button className="mt-4 md:mt-0 bg-rogo-blue hover:bg-blue-600">Add New Debt</Button>
      </div>
      
      {/* Search and filter */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            placeholder="Search by creditor name" 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      {/* Tabs */}
      <Tabs defaultValue="all" className="mb-6" onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 mb-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="overdue">Overdue</TabsTrigger>
          <TabsTrigger value="paid">Paid</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="space-y-4">
          {filteredDebts.length > 0 ? (
            filteredDebts.map(debt => (
              <DebtCard key={debt.id} {...debt} />
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-rogo-text-secondary">No debts found. Try adjusting your search.</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="pending" className="space-y-4">
          {filteredDebts.length > 0 ? (
            filteredDebts.map(debt => (
              <DebtCard key={debt.id} {...debt} />
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-rogo-text-secondary">No pending debts found.</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="overdue" className="space-y-4">
          {filteredDebts.length > 0 ? (
            filteredDebts.map(debt => (
              <DebtCard key={debt.id} {...debt} />
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-rogo-text-secondary">No overdue debts found.</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="paid" className="space-y-4">
          {filteredDebts.length > 0 ? (
            filteredDebts.map(debt => (
              <DebtCard key={debt.id} {...debt} />
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-rogo-text-secondary">No paid debts found.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Debts;
