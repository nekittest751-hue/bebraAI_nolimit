export type SubscriptionLevel = 'FREE' | 'NORMAL' | 'PRO' | 'MAX';

export type Role = 'user' | 'assistant' | 'system';

export type Mode = 'thinking' | 'search' | 'upload' | 'split' | 'fast' | 'code' | 'debug';

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  content2?: string; // For split mode
  model: string;
  model2?: string; // For split mode
  mode?: Mode;
  timestamp: number;
  fileName?: string;
  fileContent?: string;
  isSplit?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: number;
}
