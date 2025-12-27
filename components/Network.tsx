
import React, { useState } from 'react';
import { SUGGESTED_CONNECTIONS } from '../constants';
import { User } from '../types';
import { UserPlus, Check, Sparkles } from 'lucide-react';
import { draftNetworkingMessage } from '../services/geminiService';

const Network: React.FC = () => {
  const [connections, setConnections] = useState<string[]>([]);
  const [aiLoading, setAiLoading] = useState<string | null>(null);
  const [aiDraft, setAiDraft] = useState<{ id: string, text: string } | null>(null);

  const toggleConnect = (id: string) => {
    if (connections.includes(id)) {
      setConnections(connections.filter(cid => cid !== id));
    } else {
      setConnections([...connections, id]);
    }
  };

  const handleAiDraft = async (user: User) => {
    setAiLoading(user.id);
    const draft = await draftNetworkingMessage(user.name, user.major);
    setAiDraft({ id: user.id, text: draft });
    setAiLoading(null);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-1">Manage my network</h2>
        <p className="text-sm text-gray-500">You have 124 professional connections</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SUGGESTED_CONNECTIONS.map((user) => (
          <div key={user.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col items-center p-4 text-center relative hover:shadow-md transition-shadow">
            <div className="w-full h-16 bg-gradient-to-r from-blue-400 to-indigo-500 absolute top-0 left-0"></div>
            <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full border-4 border-white z-10 mt-6 mb-3 object-cover shadow-sm" />
            <h3 className="font-semibold text-gray-900">{user.name}</h3>
            <p className="text-xs text-gray-500 font-medium mb-1">{user.major}</p>
            <p className="text-[10px] text-gray-400 mb-4">{user.university}</p>
            
            <div className="flex flex-wrap justify-center gap-1 mb-6">
              {user.skills.map(s => (
                <span key={s} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-[10px]">{s}</span>
              ))}
            </div>

            <div className="mt-auto w-full space-y-2">
              <button
                onClick={() => toggleConnect(user.id)}
                className={`w-full flex items-center justify-center space-x-2 py-1.5 rounded-full font-medium text-sm transition-colors ${
                  connections.includes(user.id)
                    ? 'border border-gray-300 text-gray-600 hover:bg-gray-50'
                    : 'border border-blue-600 text-blue-600 hover:bg-blue-50'
                }`}
              >
                {connections.includes(user.id) ? (
                  <><Check className="w-4 h-4" /> <span>Connected</span></>
                ) : (
                  <><UserPlus className="w-4 h-4" /> <span>Connect</span></>
                )}
              </button>

              <button
                onClick={() => handleAiDraft(user)}
                disabled={aiLoading === user.id}
                className="w-full flex items-center justify-center space-x-2 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold hover:bg-indigo-100 transition-colors disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{aiLoading === user.id ? 'Generating...' : 'Draft Networking Msg'}</span>
              </button>
            </div>

            {aiDraft?.id === user.id && (
              <div className="mt-4 p-3 bg-yellow-50 rounded-lg text-left border border-yellow-200 relative animate-in zoom-in-95">
                <button 
                  onClick={() => setAiDraft(null)}
                  className="absolute top-1 right-1 text-yellow-800 text-xs"
                >
                  ✕
                </button>
                <p className="text-[11px] font-bold text-yellow-800 uppercase mb-1 flex items-center">
                   AI Draft
                </p>
                <p className="text-[11px] text-gray-700 leading-tight italic">"{aiDraft.text}"</p>
                <button className="w-full mt-2 text-[10px] bg-white border border-yellow-300 rounded py-1 hover:bg-yellow-100 font-bold uppercase tracking-wider text-yellow-800">
                  Copy to Clipboard
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Network;
