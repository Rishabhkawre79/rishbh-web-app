
export interface User {
  id: string;
  name: string;
  avatar: string;
  major: string;
  university: string;
  skills: string[];
  bio: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
}

export interface ChatSession {
  participant: User;
  lastMessage: string;
  timestamp: string;
}

export enum NavigationTab {
  FEED = 'FEED',
  NETWORK = 'NETWORK',
  MESSAGING = 'MESSAGING',
  PROFILE = 'PROFILE'
}
