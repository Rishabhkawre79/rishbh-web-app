
import React, { useState } from 'react';
import { NavigationTab } from './types';
import Navbar from './components/Navbar';
import Feed from './components/Feed';
import Network from './components/Network';
import Messaging from './components/Messaging';
import Profile from './components/Profile';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>(NavigationTab.FEED);

  const renderContent = () => {
    switch (activeTab) {
      case NavigationTab.FEED:
        return <Feed />;
      case NavigationTab.NETWORK:
        return <Network />;
      case NavigationTab.MESSAGING:
        return <Messaging />;
      case NavigationTab.PROFILE:
        return <Profile />;
      default:
        return <Feed />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f4f6]">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto h-full">
          <div className="flex flex-col md:flex-row gap-6 h-full">
            
            {/* Left Sidebar (Desktop only) */}
            <aside className="hidden lg:block w-64 pt-6 space-y-4 sticky top-14 h-fit">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="h-12 bg-blue-600"></div>
                <div className="px-4 pb-4">
                  <div className="flex justify-center -mt-8 mb-2">
                    <img src="https://picsum.photos/seed/me/200" alt="Me" className="w-16 h-16 rounded-full border-2 border-white object-cover" />
                  </div>
                  <div className="text-center mb-4">
                    <h3 className="font-bold text-sm">Alex Johnson</h3>
                    <p className="text-[11px] text-gray-500">Computer Science Student at Stanford</p>
                  </div>
                  <div className="border-t pt-3 space-y-2 text-[11px]">
                    <div className="flex justify-between hover:bg-gray-50 p-1 rounded cursor-pointer">
                      <span className="text-gray-500 font-medium">Profile viewers</span>
                      <span className="text-blue-600 font-bold">42</span>
                    </div>
                    <div className="flex justify-between hover:bg-gray-50 p-1 rounded cursor-pointer">
                      <span className="text-gray-500 font-medium">Post impressions</span>
                      <span className="text-blue-600 font-bold">1,204</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <h4 className="text-xs font-bold text-gray-900 mb-3 uppercase tracking-wider">Recent Groups</h4>
                <div className="space-y-2">
                  {['React Developers', 'AI Researchers', 'Stanford 2025'].map(group => (
                    <div key={group} className="text-xs text-gray-500 hover:text-blue-600 cursor-pointer flex items-center">
                      <span className="mr-2">#</span> {group}
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 pb-20 md:pb-0">
              {renderContent()}
            </div>

            {/* Right Sidebar (Desktop only, except on Messaging) */}
            {activeTab !== NavigationTab.MESSAGING && (
              <aside className="hidden xl:block w-72 pt-6 sticky top-14 h-fit">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                  <h4 className="text-sm font-bold text-gray-900 mb-4">Add to your feed</h4>
                  <div className="space-y-4">
                    {[
                      { name: 'Dr. Jane Smith', title: 'AI Ethics Professor', img: 'https://picsum.photos/seed/jane/100' },
                      { name: 'NVIDIA Students', title: 'Company • Technology', img: 'https://picsum.photos/seed/nvidia/100' },
                    ].map(rec => (
                      <div key={rec.name} className="flex items-start space-x-3">
                        <img src={rec.img} alt={rec.name} className="w-10 h-10 rounded-full" />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-semibold truncate">{rec.name}</h5>
                          <p className="text-[10px] text-gray-500 truncate">{rec.title}</p>
                          <button className="mt-1 border border-gray-400 text-gray-600 text-[11px] font-bold px-3 py-1 rounded-full hover:bg-gray-50 hover:border-gray-600">
                            + Follow
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            )}

          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 z-50">
        <button onClick={() => setActiveTab(NavigationTab.FEED)} className={`flex flex-col items-center space-y-1 ${activeTab === NavigationTab.FEED ? 'text-black' : 'text-gray-400'}`}>
          <div className="w-6 h-6 bg-current opacity-20 absolute rounded-full scale-150"></div>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        {/* Simplified mobile nav, the top nav actually handles it fine on mobile too but we can add more if needed */}
      </div>
    </div>
  );
};

export default App;
