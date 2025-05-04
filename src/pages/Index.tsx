
import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, CheckCircle, Lock, MessageCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-6 py-20 md:py-24">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-12 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Get Control of Your Debts</h1>
              <p className="text-xl mb-8">RoGo brings all your debts and collection demands together in one secure place with AI support.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg">
                  <NavLink to="/app/dashboard">Try Demo</NavLink>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-6 text-lg">
                  <NavLink to="#">Learn More</NavLink>
                </Button>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden transform md:rotate-2 transition-all hover:rotate-0">
                <img 
                  src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=600&q=80" 
                  alt="RoGo App Interface" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Problems RoGo Solves</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="mb-4 text-red-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Fragmented Bills</h3>
                <p className="text-gray-600">Stop juggling invoices and debt collection demands from different sources.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="mb-4 text-red-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Missing Overview</h3>
                <p className="text-gray-600">Gain a comprehensive view of all your financial obligations in one place.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="mb-4 text-red-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Financial Stress</h3>
                <p className="text-gray-600">Reduce anxiety with timely reminders and accessible payment options.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Core Features</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <Lock className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Secure BankID Login</h3>
                <p className="text-gray-600">Access your financial information securely with BankID authentication.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Comprehensive Debt Overview</h3>
                <p className="text-gray-600">See all your debts and collection demands in one organized dashboard.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Timely Reminders</h3>
                <p className="text-gray-600">Receive notifications before due dates to avoid unnecessary fees and remarks.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <MessageCircle className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">AI Support Assistant</h3>
                <p className="text-gray-600">Get answers to your debt-related questions and personalized guidance.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Payment Options</h3>
                <p className="text-gray-600">Request extensions, arrange installment plans, or get connected with legal advice.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="mr-4 text-blue-500">
                <CheckCircle className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Clear Status Tracking</h3>
                <p className="text-gray-600">Easily track the status of all your debts with visual indicators and status updates.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">What Users Are Saying</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <p className="italic text-gray-600 mb-4">"RoGo has given me peace of mind. I no longer miss payments and have a clear picture of my financial situation."</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-3">
                    S
                  </div>
                  <div>
                    <p className="font-medium">Sarah J.</p>
                    <p className="text-sm text-gray-500">RoGo User</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <p className="italic text-gray-600 mb-4">"The AI assistant helped me understand my debt collection notice and negotiate a payment plan I could actually afford."</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-3">
                    M
                  </div>
                  <div>
                    <p className="font-medium">Marcus T.</p>
                    <p className="text-sm text-gray-500">RoGo User</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <p className="italic text-gray-600 mb-4">"Before RoGo, I was overwhelmed with bills from different sources. Now everything is organized in one place."</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-3">
                    A
                  </div>
                  <div>
                    <p className="font-medium">Anna L.</p>
                    <p className="text-sm text-gray-500">RoGo User</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Ready to Take Control of Your Financial Future?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Join thousands of users who have simplified their debt management with RoGo's secure platform.</p>
          <Button asChild className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg inline-flex items-center">
            <NavLink to="/app/dashboard">
              Get Started Now
              <ArrowRight className="ml-2" />
            </NavLink>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-rogo-blue to-rogo-indigo flex items-center justify-center">
                  <span className="text-white font-bold">R</span>
                </div>
                <span className="text-xl font-bold">RoGo</span>
              </div>
              <p className="text-gray-400">Helping you manage all your debts and collection demands in one secure place.</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Debt Overview</a></li>
                <li><a href="#" className="hover:text-white">AI Assistant</a></li>
                <li><a href="#" className="hover:text-white">Payment Options</a></li>
                <li><a href="#" className="hover:text-white">Reminders</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Twitter</a></li>
                <li><a href="#" className="hover:text-white">Facebook</a></li>
                <li><a href="#" className="hover:text-white">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white">Instagram</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">&copy; 2025 RoGo. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
