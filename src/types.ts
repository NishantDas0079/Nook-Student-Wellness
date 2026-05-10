/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  totem: string;
  university: string;
  avatar: string;
  createdAt: number;
}

export type MoodScore = 1 | 2 | 3 | 4 | 5;

export interface MoodLog {
  id: string;
  userId: string;
  score: MoodScore;
  tags: string[];
  timestamp: number;
}

export interface Post {
  id: string;
  userId: string;
  userTotem: string;
  content: string;
  supports: number;
  timestamp: number;
  university: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export const STRESSORS = [
  'Academic',
  'Social',
  'Financial',
  'Health',
  'Family',
  'Career',
  'Loneliness',
  'Exam Pressure',
  'Burnout',
  'Homesickness'
];

export const TOTEMS = [
  { name: 'Mellow Marshmallow', icon: '☁️' },
  { name: 'Swift Sparrow', icon: '🐦' },
  { name: 'Quiet Koala', icon: '🐨' },
  { name: 'Brave Badger', icon: '🦡' },
  { name: 'Loyal Lynx', icon: '🐱' },
  { name: 'Golden Gecko', icon: '🦎' },
  { name: 'Wise Whale', icon: '🐋' },
  { name: 'Patient Panda', icon: '🐼' },
];
