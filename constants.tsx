
import { User, Post } from './types';

export const CURRENT_USER: User = {
  id: 'me',
  name: 'Alex Johnson',
  avatar: 'https://picsum.photos/seed/me/200',
  major: 'Computer Science',
  university: 'Stanford University',
  skills: ['React', 'TypeScript', 'AI Engineering'],
  bio: 'Passionate student exploring the intersection of AI and frontend development.'
};

export const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    authorId: 'user1',
    authorName: 'Sarah Chen',
    authorAvatar: 'https://picsum.photos/seed/sarah/200',
    content: 'Just finished my midterms! Looking for a study group for Advanced Algorithms.',
    timestamp: '2h ago',
    likes: 12
  },
  {
    id: '2',
    authorId: 'user2',
    authorName: 'Marcus Wright',
    authorAvatar: 'https://picsum.photos/seed/marcus/200',
    content: 'Does anyone have experience with the Gemini API? I am trying to build a smart resume analyzer.',
    timestamp: '5h ago',
    likes: 24
  }
];

export const SUGGESTED_CONNECTIONS: User[] = [
  {
    id: 'user3',
    name: 'Emily Davis',
    avatar: 'https://picsum.photos/seed/emily/200',
    major: 'Business Administration',
    university: 'Harvard',
    skills: ['Marketing', 'Public Speaking'],
    bio: 'Looking for tech co-founders.'
  },
  {
    id: 'user4',
    name: 'Kevin Park',
    avatar: 'https://picsum.photos/seed/kevin/200',
    major: 'Mechanical Engineering',
    university: 'MIT',
    skills: ['CAD', 'Robotics'],
    bio: 'Building the next generation of drones.'
  }
];
