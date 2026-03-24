import React, { useState } from 'react';
import { Settings as SettingsIcon, Store, Receipt, Users, Shield, Bell, Save } from 'lucide-react';

export const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General Settings', icon: Store },
    { id: 'tax', label: 'Tax & Invoicing', icon: Receipt },
    { id: 'users', label: 'User Roles', icon: Users },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
          <p className="text-sm text-gray-500 mt-1">Configure your POS application preferences</p>
        </div>
        <button className="flex items-center bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm shadow-blue-500/30">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-64 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <nav className="flex flex-col">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-3 px-4 py-3.5 text-sm font-medium transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-blue-50 text-blue-700 border-l-2 border-blue-600' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-2 border-transparent'
                  }`}
                >
                  <tab.icon className="h-5 w-5 opacity-70" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:p-8">
          {activeTab === 'general' && (
            <div className="space-y-6 max-w-2xl">
              <h2 className="text-lg font-bold text-gray-900 flex items-center border-b pb-4">
                <Store className="h-5 w-5 mr-2 text-gray-400" />
                Store Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Store Name</label>
                  <input type="text" defaultValue="Nexus POS Tech Store" className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Phone Contact</label>
                  <input type="text" defaultValue="+1 900 800 1000" className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">Store Address</label>
                  <textarea rows="3" defaultValue="123 Tech Boulevard, Innovation District, NY 10001" className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Currency Symbol</label>
                  <select className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>$ (USD)</option>
                    <option>€ (EUR)</option>
                    <option>£ (GBP)</option>
                    <option>₹ (INR)</option>
                  </select>
                </div>
              </div>
            </div>
          )}
          
          {activeTab !== 'general' && (
            <div className="flex flex-col items-center justify-center p-12 text-center h-full min-h-[400px]">
              <div className="bg-gray-50 p-6 rounded-full border border-gray-100 mb-4">
                <SettingsIcon className="h-12 w-12 text-gray-300" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Module Under Construction</h3>
              <p className="text-gray-500 mt-2 max-w-sm">
                The {tabs.find(t => t.id === activeTab)?.label} configuration is coming soon in the next update.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
