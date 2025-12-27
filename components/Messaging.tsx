
import React, { useState } from 'react';
import { SUGGESTED_CONNECTIONS, CURRENT_USER } from '../constants';
import { Message, User } from '../types';
// Added MessageSquare to the imports from lucide-react
import { Send, Image as ImageIcon, Paperclip, MoreHorizontal, ChevronLeft, MessageSquare } from 'lucide-react';

const Messaging: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(SUGGESTED_CONNECTIONS[0]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    [SUGGESTED_CONNECTIONS[0].id]: [
      { id: '1', senderId: SUGGESTED_CONNECTIONS[0].id, receiverId: 'me', text: "Hey! I'm looking for a developer to help with my drone project. Interested?", timestamp: '9:41 AM' },
      { id: '2', senderId: 'me', receiverId: SUGGESTED_CONNECTIONS[0].id, text: "Potentially! What tech stack are you using?", timestamp: '9:45 AM' }
    ]
  });
  const [inputText, setInputText] = useState('');

  const handleSendMessage = () => {
    if (!inputText.trim() || !selectedUser) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      receiverId: selectedUser.id,
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages({
      ...messages,
      [selectedUser.id]: [...(messages[selectedUser.id] || []), newMessage]
    });
    setInputText('');
  };

  return (
    <div className="h-[calc(100vh-56px)] flex bg-white overflow-hidden">
      {/* Sidebar - Chat List */}
      <div className={`w-full md:w-80 border-r flex-col ${selectedUser ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="font-semibold text-lg">Messaging</h2>
          <MoreHorizontal className="w-5 h-5 text-gray-500 cursor-pointer" />
        </div>
        <div className="flex-1 overflow-y-auto">
          {SUGGESTED_CONNECTIONS.map((user) => (
            <div 
              key={user.id} 
              onClick={() => setSelectedUser(user)}
              className={`flex items-center space-x-3 p-3 cursor-pointer hover:bg-gray-50 transition-colors border-l-4 ${
                selectedUser?.id === user.id ? 'bg-blue-50 border-blue-600' : 'border-transparent'
              }`}
            >
              <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium text-sm text-gray-900 truncate">{user.name}</h4>
                  <span className="text-[10px] text-gray-400">9:41 AM</span>
                </div>
                <p className="text-xs text-gray-500 truncate">
                  {/* Fixed the 'at' method error by using traditional array indexing for better environment compatibility */}
                  {messages[user.id] && messages[user.id].length > 0 
                    ? messages[user.id][messages[user.id].length - 1].text 
                    : "Start a conversation..."}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      {selectedUser ? (
        <div className="flex-1 flex flex-col bg-gray-50">
          {/* Chat Header */}
          <div className="bg-white p-4 border-b flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-3">
              <button className="md:hidden" onClick={() => setSelectedUser(null)}>
                <ChevronLeft className="w-6 h-6" />
              </button>
              <img src={selectedUser.avatar} alt={selectedUser.name} className="w-10 h-10 rounded-full" />
              <div>
                <h3 className="font-semibold text-sm leading-tight">{selectedUser.name}</h3>
                <p className="text-xs text-green-500 flex items-center">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>
                  Online
                </p>
              </div>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {(messages[selectedUser.id] || []).map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm shadow-sm ${
                    msg.senderId === 'me' 
                      ? 'bg-blue-600 text-white rounded-br-none' 
                      : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className={`text-[9px] mt-1 block ${msg.senderId === 'me' ? 'text-blue-100' : 'text-gray-400'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-4 bg-white border-t">
            <div className="flex items-center space-x-3">
              <div className="flex space-x-2 text-gray-400">
                <ImageIcon className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                <Paperclip className="w-5 h-5 cursor-pointer hover:text-blue-600" />
              </div>
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Write a message..." 
                className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 hidden md:flex flex-col items-center justify-center text-center p-8 text-gray-500">
          {/* Resolved the missing 'MessageSquare' component error */}
          <MessageSquare className="w-16 h-16 mb-4 text-gray-200" />
          <h2 className="text-xl font-semibold text-gray-700">Select a message</h2>
          <p className="max-w-xs text-sm">Choose from your existing conversations or start a new one to connect with other students.</p>
        </div>
      )}
    </div>
  );
};

export default Messaging;
