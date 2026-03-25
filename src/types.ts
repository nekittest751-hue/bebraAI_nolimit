export type Subscription = "FREE" | "NORMAL" | "PRO" | "MAX";

export type ModelMode = "thinking" | "code" | "debug" | "fast" | "search" | "upload" | "split";

export interface Model {
  id: string;
  name: string;
  minSubscription: Subscription;
  description: string;
}

export interface AttachedFile {
  name: string;
  content: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  model?: string;
  modelId?: string;
  subscription?: Subscription;
  mode?: ModelMode;
  timestamp: number;
  generationPrompt?: string;
  generationModes?: ModelMode[];

  thoughtProcess?: string;
  searchQuery?: string;
  splitContent?: [string, string];
  liked?: boolean;
  disliked?: boolean;

  attachedFiles?: AttachedFile[];
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}
