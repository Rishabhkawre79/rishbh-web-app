
import React, { useState } from 'react';
import { CURRENT_USER } from '../constants';
import { MapPin, Building, GraduationCap, Edit2, Sparkles, Check } from 'lucide-react';
import { improveProfileBio } from '../services/geminiService';

const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(CURRENT_USER.bio);
  const [isImproving, setIsImproving] = useState(false);

  const handleAiImprove = async () => {
    setIsImproving(true);
    const improved = await improveProfileBio(bio, CURRENT_USER.major);
    setBio(improved);
    setIsImproving(false);
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      {/* Header Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
        <div className="h-40 bg-gradient-to-r from-blue-600 to-indigo-700 relative">
          <button className="absolute bottom-4 right-4 bg-white/20 hover:bg-white/30 p-2 rounded-full text-white transition-colors">
            <Edit2 className="w-4 h-4" />
          </button>
        </div>
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-4">
            <img src={CURRENT_USER.avatar} alt="Me" className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover" />
          </div>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{CURRENT_USER.name}</h1>
              <p className="text-gray-600 mb-2">{CURRENT_USER.major} at {CURRENT_USER.university}</p>
              <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs text-gray-500 mb-4">
                <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> Palo Alto, CA</span>
                <span className="flex items-center text-blue-600 font-semibold cursor-pointer hover:underline">124 connections</span>
              </div>
            </div>
            <button className="bg-blue-600 text-white px-6 py-1.5 rounded-full font-semibold text-sm hover:bg-blue-700 transition-colors">
              Open to work
            </button>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-900">About</h2>
          <div className="flex space-x-2">
            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Edit2 className="w-4 h-4 text-gray-500" />
              </button>
            ) : (
              <button 
                onClick={() => setIsEditing(false)}
                className="p-1.5 hover:bg-green-100 rounded-full transition-colors text-green-600"
              >
                <Check className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        
        {isEditing ? (
          <div className="space-y-4">
            <textarea 
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full min-h-[120px] p-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <button
              onClick={handleAiImprove}
              disabled={isImproving}
              className="flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-100 transition-colors disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isImproving ? 'Improving with Gemini...' : 'Improve with AI'}</span>
            </button>
          </div>
        ) : (
          <p className="text-sm text-gray-600 leading-relaxed">
            {bio}
          </p>
        )}
      </div>

      {/* Experience / Education Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Experience & Education</h2>
        <div className="space-y-6">
          <div className="flex space-x-4">
            <div className="p-2 bg-gray-100 rounded h-fit"><GraduationCap className="w-6 h-6 text-gray-600" /></div>
            <div>
              <h4 className="font-semibold text-sm">{CURRENT_USER.university}</h4>
              <p className="text-xs text-gray-600">Bachelor of Science, {CURRENT_USER.major}</p>
              <p className="text-[11px] text-gray-400">2021 - 2025 (Expected)</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <div className="p-2 bg-gray-100 rounded h-fit"><Building className="w-6 h-6 text-gray-600" /></div>
            <div>
              <h4 className="font-semibold text-sm">Tech Intern @ Google</h4>
              <p className="text-xs text-gray-600">Software Engineering Internship</p>
              <p className="text-[11px] text-gray-400">Summer 2023</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
