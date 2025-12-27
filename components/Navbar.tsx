
import React from 'react';
import { NavigationTab } from '../types';
import { Home, Users, MessageSquare, User, Search, Bell } from 'lucide-react';

interface NavbarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: NavigationTab.FEED, label: 'Home', icon: Home },
    { id: NavigationTab.NETWORK, label: 'My Network', icon: Users },
    { id: NavigationTab.MESSAGING, label: 'Messaging', icon: MessageSquare },
    { id: NavigationTab.PROFILE, label: 'Me', icon: User },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 text-white font-bold p-1 rounded">EC</div>
          <div className="hidden sm:block relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search students..." 
              className="pl-10 pr-4 py-1.5 bg-gray-100 rounded-md text-sm border-none focus:ring-2 focus:ring-blue-500 w-64"
            />
          </div>
        </div>

        <div className="flex items-center space-x-1 md:space-x-4 h-full">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center px-3 h-full border-b-2 transition-colors ${
                activeTab === item.id 
                  ? 'border-black text-black' 
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] mt-1 hidden md:block">{item.label}</span>
            </button>
          ))}
          <div className="w-px h-8 bg-gray-200 mx-2 hidden md:block"></div>
          <button className="text-gray-500 hover:text-black">
            <Bell className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
