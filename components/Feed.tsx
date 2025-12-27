
import React, { useState } from 'react';
import { INITIAL_POSTS, CURRENT_USER } from '../constants';
import { Post } from '../types';
import { ThumbsUp, MessageCircle, Share2, Send } from 'lucide-react';

const Feed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [newPost, setNewPost] = useState('');

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;
    const post: Post = {
      id: Date.now().toString(),
      authorId: CURRENT_USER.id,
      authorName: CURRENT_USER.name,
      authorAvatar: CURRENT_USER.avatar,
      content: newPost,
      timestamp: 'Just now',
      likes: 0
    };
    setPosts([post, ...posts]);
    setNewPost('');
  };

  return (
    <div className="max-w-2xl mx-auto py-6 space-y-4 px-4">
      {/* Create Post Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex space-x-3">
          <img src={CURRENT_USER.avatar} alt="Me" className="w-12 h-12 rounded-full" />
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="What's on your mind, Alex?"
            className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none min-h-[100px]"
          />
        </div>
        <div className="flex justify-end mt-3 border-t pt-3">
          <button
            onClick={handlePostSubmit}
            disabled={!newPost.trim()}
            className="bg-blue-600 text-white px-5 py-1.5 rounded-full font-medium text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Post</span>
          </button>
        </div>
      </div>

      {/* Posts List */}
      {posts.map((post) => (
        <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2">
          <div className="p-4">
            <div className="flex items-center space-x-3 mb-3">
              <img src={post.authorAvatar} alt={post.authorName} className="w-12 h-12 rounded-full" />
              <div>
                <h3 className="font-semibold text-sm hover:underline hover:text-blue-600 cursor-pointer">{post.authorName}</h3>
                <p className="text-xs text-gray-500">{post.timestamp}</p>
              </div>
            </div>
            <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{post.content}</p>
          </div>
          <div className="px-4 py-2 border-t border-gray-100 flex items-center space-x-6">
            <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 text-xs font-medium py-2">
              <ThumbsUp className="w-4 h-4" />
              <span>Like {post.likes > 0 && `(${post.likes})`}</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 text-xs font-medium py-2">
              <MessageCircle className="w-4 h-4" />
              <span>Comment</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 text-xs font-medium py-2">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Feed;
