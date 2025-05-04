
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Bell, FileText, MessageCircle, Settings, User } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

const Layout = () => {
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <NavLink to="/app" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-rogo-blue to-rogo-indigo flex items-center justify-center">
              <span className="text-white font-bold">R</span>
            </div>
            <span className="text-xl font-bold text-rogo-text-primary">RoGo</span>
          </NavLink>
          
          <nav className="hidden md:flex items-center space-x-4">
            <NavLink 
              to="/app/dashboard" 
              className={({ isActive }) => 
                isActive ? "text-rogo-blue font-medium" : "text-rogo-text-secondary hover:text-rogo-blue"
              }
              end
            >
              Dashboard
            </NavLink>
            <NavLink 
              to="/app/debts" 
              className={({ isActive }) => 
                isActive ? "text-rogo-blue font-medium" : "text-rogo-text-secondary hover:text-rogo-blue"
              }
            >
              My Debts
            </NavLink>
            <NavLink 
              to="/app/assistant" 
              className={({ isActive }) => 
                isActive ? "text-rogo-blue font-medium" : "text-rogo-text-secondary hover:text-rogo-blue"
              }
            >
              AI Assistant
            </NavLink>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-rogo-text-secondary">
              <Bell size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="text-rogo-text-secondary">
              <User size={20} />
            </Button>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-grow bg-gray-50">
        <Outlet />
      </main>
      
      {/* Footer for mobile navigation */}
      {isMobile && (
        <footer className="bg-white border-t border-gray-200 py-2">
          <div className="container mx-auto">
            <div className="flex justify-around items-center">
              <NavLink to="/app/dashboard" className={({ isActive }) => `p-2 ${isActive ? 'text-rogo-blue' : 'text-rogo-text-secondary'}`} end>
                <div className="flex flex-col items-center">
                  <FileText size={20} />
                  <span className="text-xs mt-1">Dashboard</span>
                </div>
              </NavLink>
              <NavLink to="/app/debts" className={({ isActive }) => `p-2 ${isActive ? 'text-rogo-blue' : 'text-rogo-text-secondary'}`}>
                <div className="flex flex-col items-center">
                  <FileText size={20} />
                  <span className="text-xs mt-1">Debts</span>
                </div>
              </NavLink>
              <NavLink to="/app/assistant" className={({ isActive }) => `p-2 ${isActive ? 'text-rogo-blue' : 'text-rogo-text-secondary'}`}>
                <div className="flex flex-col items-center">
                  <MessageCircle size={20} />
                  <span className="text-xs mt-1">Assistant</span>
                </div>
              </NavLink>
              <NavLink to="/app/settings" className={({ isActive }) => `p-2 ${isActive ? 'text-rogo-blue' : 'text-rogo-text-secondary'}`}>
                <div className="flex flex-col items-center">
                  <Settings size={20} />
                  <span className="text-xs mt-1">Settings</span>
                </div>
              </NavLink>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;
