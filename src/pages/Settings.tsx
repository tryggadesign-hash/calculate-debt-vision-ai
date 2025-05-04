
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, Shield, User } from 'lucide-react';

const Settings = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-rogo-text-primary">Settings</h1>
        <p className="text-rogo-text-secondary">Manage your account preferences</p>
      </div>
      
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-8">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        
        {/* Profile Settings */}
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your account details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex flex-col space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <input
                    id="name"
                    type="text"
                    className="px-3 py-2 border rounded-md"
                    defaultValue="John Doe"
                  />
                </div>
                
                <div className="flex flex-col space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <input
                    id="email"
                    type="email"
                    className="px-3 py-2 border rounded-md"
                    defaultValue="john.doe@example.com"
                  />
                </div>
                
                <div className="flex flex-col space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <input
                    id="phone"
                    type="tel"
                    className="px-3 py-2 border rounded-md"
                    defaultValue="+1 (555) 123-4567"
                  />
                </div>
                
                <div className="flex justify-end">
                  <Button className="bg-rogo-blue hover:bg-blue-600">Save Changes</Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Connected Accounts</CardTitle>
              <CardDescription>Manage your linked accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                      <User className="h-6 w-6 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-medium text-rogo-text-primary">Bank Account</p>
                      <p className="text-sm text-rogo-text-secondary">Connected on May 1, 2025</p>
                    </div>
                  </div>
                  <Button variant="outline">Disconnect</Button>
                </div>
                
                <Button className="bg-rogo-blue hover:bg-blue-600">Connect New Account</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Notification Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Manage how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-medium text-lg">Email Notifications</h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="payment-reminder">Payment Reminders</Label>
                      <p className="text-sm text-rogo-text-secondary">
                        Receive notifications before payment due dates
                      </p>
                    </div>
                    <Switch id="payment-reminder" defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="new-debt">New Debt Alerts</Label>
                      <p className="text-sm text-rogo-text-secondary">
                        Be notified when a new debt is added to your account
                      </p>
                    </div>
                    <Switch id="new-debt" defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="status-changes">Status Changes</Label>
                      <p className="text-sm text-rogo-text-secondary">
                        Get alerts when a debt status changes
                      </p>
                    </div>
                    <Switch id="status-changes" defaultChecked />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-medium text-lg">Push Notifications</h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="push-enabled">Enable Push Notifications</Label>
                      <p className="text-sm text-rogo-text-secondary">
                        Receive notifications on your mobile device
                      </p>
                    </div>
                    <Switch id="push-enabled" />
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <Button className="bg-rogo-blue hover:bg-blue-600">Save Preferences</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Security Settings */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Manage your account security</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-medium text-lg">Change Password</h3>
                  
                  <div className="flex flex-col space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <input
                      id="current-password"
                      type="password"
                      className="px-3 py-2 border rounded-md"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <input
                      id="new-password"
                      type="password"
                      className="px-3 py-2 border rounded-md"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <input
                      id="confirm-password"
                      type="password"
                      className="px-3 py-2 border rounded-md"
                    />
                  </div>
                  
                  <div className="flex justify-end">
                    <Button className="bg-rogo-blue hover:bg-blue-600">Update Password</Button>
                  </div>
                </div>
                
                <div className="pt-4 border-t space-y-4">
                  <h3 className="font-medium text-lg">Two-Factor Authentication</h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="2fa">Enable Two-Factor Authentication</Label>
                      <p className="text-sm text-rogo-text-secondary">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <Switch id="2fa" />
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <h3 className="font-medium text-lg mb-4">Login Sessions</h3>
                  
                  <div className="space-y-4">
                    <div className="p-4 border rounded-md">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-rogo-text-primary">Current Session</p>
                          <p className="text-sm text-rogo-text-secondary">Stockholm, Sweden • Chrome on macOS</p>
                        </div>
                        <Shield className="h-5 w-5 text-rogo-emerald" />
                      </div>
                    </div>
                    
                    <Button variant="outline" className="text-red-500 hover:text-red-700 hover:bg-red-50">
                      Sign Out All Other Sessions
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
