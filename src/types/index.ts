export type PageKey =
  | 'landing'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'verify-email'
  | 'dashboard'
  | 'new-chat'
  | 'chat'
  | 'chat-history'
  | 'prompt-library'
  | 'favorites'
  | 'archived'
  | 'profile'
  | 'settings'
  | 'billing'
  | 'notifications'
  | 'not-found';

export type ChatStatus = 'idle' | 'streaming' | 'error' | 'paused';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  model?: string;
  tokens?: number;
  isLiked?: boolean;
  isDisliked?: boolean;
  isEdited?: boolean;
  isLoading?: boolean;
}

export interface ChatConversation {
  id: string;
  title: string;
  messages: Message[];
  model: string;
  createdAt: Date;
  updatedAt: Date;
  isPinned: boolean;
  isFavorite: boolean;
  isArchived: boolean;
  isDeleted: boolean;
  folder?: string;
  tags?: string[];
}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  category: string;
  isFavorite: boolean;
  usageCount: number;
  createdAt: Date;
  updatedAt: Date;
  description?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  role: 'free' | 'pro' | 'enterprise';
  createdAt: Date;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'dark' | 'light' | 'system';
  language: string;
  notifications: boolean;
  aiModel: string;
  temperature: number;
  maxTokens: number;
  responseStyle: 'concise' | 'balanced' | 'detailed';
  sendWithEnter: boolean;
  showTimestamps: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'monthly' | 'yearly';
  features: string[];
  isPopular?: boolean;
  tokensPerDay: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
}

export interface AIModel {
  id: string;
  name: string;
  description: string;
  icon: string;
  maxTokens: number;
  supportsVision: boolean;
  supportsStreaming: boolean;
  isPremium: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface FileAttachment {
  id: string;
  name: string;
  type: 'image' | 'document' | 'code' | 'other';
  size: number;
  url: string;
}