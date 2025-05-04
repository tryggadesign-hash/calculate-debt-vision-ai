import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import DebtCard from '@/components/DebtCard';
import { Bell, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Mock data for the dashboard
const mockSummary = {
  totalDebt: 12570.45,
  paidThisMonth: 1250.00,
  upcomingPayments: 2350.75,
  overdue: 750.00
};

const mockDueSoon = [
  { id: 1, creditor: 'City Electricity', amount: 142.50, dueDate: '2025-05-10', status: 'pending' as const, reference: 'EL-2023-5698' },
  { id: 2, creditor: 'Student Loan Service', amount: 320.75, dueDate: '2025-05-15', status: 'pending' as const, reference: 'SL-458721' },
];

const pieData = [
  { name: 'Paid', value: mockSummary.paidThisMonth, color: '#10B981' },
  { name: 'Upcoming', value: mockSummary.upcomingPayments, color: '#F59E0B' },
  { name: 'Overdue', value: mockSummary.overdue, color: '#EF4444' },
];

const Dashboard = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-rogo-text-primary">Dashboard</h1>
          <p className="text-rogo-text-secondary">Your financial overview</p>
        </div>
        <Button className="mt-4 md:mt-0 bg-rogo-blue hover:bg-blue-600">Connect New Account</Button>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <p className="text-rogo-text-secondary">Total Debt</p>
            </div>
            <p className="text-3xl font-bold text-rogo-text-primary mt-2">
              ${mockSummary.totalDebt.toFixed(2)}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <p className="text-rogo-text-secondary">Paid This Month</p>
              <span className="flex items-center text-rogo-status-paid text-sm"><ArrowUp size={16} /> 8%</span>
            </div>
            <p className="text-3xl font-bold text-rogo-text-primary mt-2">
              ${mockSummary.paidThisMonth.toFixed(2)}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <p className="text-rogo-text-secondary">Upcoming Payments</p>
            </div>
            <p className="text-3xl font-bold text-rogo-text-primary mt-2">
              ${mockSummary.upcomingPayments.toFixed(2)}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <p className="text-rogo-text-secondary">Overdue</p>
              <span className="flex items-center text-rogo-status-overdue text-sm"><ArrowDown size={16} /> 12%</span>
            </div>
            <p className="text-3xl font-bold text-rogo-status-overdue mt-2">
              ${mockSummary.overdue.toFixed(2)}
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts and Due Soon */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Payment Overview</CardTitle>
            <CardDescription>This month's payment distribution</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            <div className="absolute flex flex-col items-center justify-center">
              <p className="text-sm text-rogo-text-secondary">Total</p>
              <p className="text-xl font-bold text-rogo-text-primary">
                ${(mockSummary.paidThisMonth + mockSummary.upcomingPayments + mockSummary.overdue).toFixed(2)}
              </p>
            </div>
          </CardContent>
          
          <div className="px-6 pb-6">
            <div className="flex flex-col space-y-2">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-rogo-text-secondary">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium text-rogo-text-primary">
                    ${item.value.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Due Soon</CardTitle>
            <CardDescription>Payments due in the next 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockDueSoon.map(debt => (
                <DebtCard key={debt.id} {...debt} />
              ))}
            </div>
            
            <div className="mt-4 text-center">
              <Button variant="link" className="text-rogo-blue">
                View All Debts
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Tips */}
      <Card className="bg-gradient-to-r from-rogo-blue/10 to-rogo-indigo/10 border-none mb-8">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <div className="bg-white p-3 rounded-full shadow-sm">
              <Bell className="h-6 w-6 text-rogo-blue" />
            </div>
            <div>
              <h3 className="font-semibold text-rogo-text-primary mb-1">Need help with your payments?</h3>
              <p className="text-rogo-text-secondary mb-4">
                Our AI assistant can help you understand your options and create a payment plan that works for you.
              </p>
              <Button className="bg-white text-rogo-blue hover:bg-gray-50">
                Chat with AI Assistant
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
