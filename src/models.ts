import { Model, Subscription } from "./types";

export const SUBSCRIPTIONS: Record<Subscription, { maxLevel: number, label: string }> = {
  FREE: { maxLevel: 1, label: "FREE (Basic)" },
  NORMAL: { maxLevel: 2, label: "NORMAL (Standard)" },
  PRO: { maxLevel: 3, label: "PRO (Code & Logic)" },
  MAX: { maxLevel: 4, label: "MAX (Preview & All)" },
};

export const MODELS: Model[] = [
  { id: "bebra-1.0-mini", name: "bebraAI 1.0 mini", minSubscription: "FREE", description: "Быстрые ответы" },
  { id: "bebra-1.0", name: "bebraAI 1.0", minSubscription: "FREE", description: "Базовая модель" },
  { id: "bebra-1.1", name: "bebraAI 1.1", minSubscription: "NORMAL", description: "Улучшенная" },
  { id: "bebra-1.1-code", name: "bebraAI 1.1 code", minSubscription: "NORMAL", description: "Для кода" },
  { id: "bebra-1.1-pro", name: "bebraAI 1.1 pro", minSubscription: "PRO", description: "Сложные задачи" },
  { id: "bebra-1.2", name: "bebraAI 1.2", minSubscription: "PRO", description: "Продвинутая" },
  { id: "bebra-1.2-code", name: "bebraAI 1.2 code preview", minSubscription: "PRO", description: "Сложный код" },
  { id: "bebra-1.2-max", name: "bebraAI 1.2 code max preview", minSubscription: "MAX", description: "Архитектура" },
  { id: "bebra-neo", name: "bebraAI Neo 1.3 mini", minSubscription: "MAX", description: "Максимальное качество" },
];
