import { SubscriptionLevel } from './types';

export interface BebraModel {
  id: string;
  name: string;
  level: SubscriptionLevel;
  type: 'text' | 'code' | 'pro' | 'max';
  description: string;
}

export const SUBSCRIPTION_LEVELS: Record<SubscriptionLevel, { order: number; label: string }> = {
  FREE: { order: 0, label: '🆓 FREE' },
  NORMAL: { order: 1, label: '💼 NORMAL' },
  PRO: { order: 2, label: '🚀 PRO' },
  MAX: { order: 3, label: '🔥 MAX' }
};

export const MODELS: BebraModel[] = [
  { id: 'bebra-1.0-mini', name: 'bebraAI 1.0 mini', level: 'FREE', type: 'text', description: 'Быстрые ответы и простые задачи' },
  { id: 'bebra-1.0', name: 'bebraAI 1.0', level: 'FREE', type: 'text', description: 'Базовая модель' },
  { id: 'bebra-1.1', name: 'bebraAI 1.1', level: 'NORMAL', type: 'text', description: 'Улучшенная модель для средних задач' },
  { id: 'bebra-1.1-code', name: 'bebraAI 1.1 code', level: 'NORMAL', type: 'code', description: 'Написание и анализ простого кода' },
  { id: 'bebra-1.1-pro', name: 'bebraAI 1.1 pro', level: 'PRO', type: 'pro', description: 'Решение сложных задач и архитектура' },
  { id: 'bebra-1.2', name: 'bebraAI 1.2', level: 'PRO', type: 'pro', description: 'Продвинутая модель широкого профиля' },
  { id: 'bebra-1.2-code-preview', name: 'bebraAI 1.2 code preview', level: 'MAX', type: 'code', description: 'Продвинутое программирование' },
  { id: 'bebra-1.2-code-max-preview', name: 'bebraAI 1.2 code max preview', level: 'MAX', type: 'max', description: 'Создание полноценных проектов' },
  { id: 'bebra-1.3-mini-preview', name: 'bebraAI 1.3 mini preview', level: 'MAX', type: 'text', description: 'Быстрые ответы уровня MAX' },
  { id: 'bebra-neo-1.3-mini', name: 'bebraAI Neo 1.3 mini', level: 'MAX', type: 'max', description: 'Экспериментальная мощная модель' },
];

export const getAvailableModels = (sub: SubscriptionLevel): BebraModel[] => {
  const userOrder = SUBSCRIPTION_LEVELS[sub].order;
  return MODELS.filter(m => SUBSCRIPTION_LEVELS[m.level].order <= userOrder);
};

export const getSmartModel = (sub: SubscriptionLevel, prompt: string, hasFile: boolean, isSplit: boolean): BebraModel => {
  const models = getAvailableModels(sub);
  const p = prompt.toLowerCase();
  
  const needsCode = p.includes('код') || p.includes('напиши') || p.includes('сделай') || p.includes('react') || p.includes('html') || p.includes('баг') || p.includes('ошибк');
  const needsPro = p.includes('архитектур') || p.includes('проект') || p.includes('сложн') || hasFile || isSplit;
  
  let match = models.reverse().find(m => {
    if (needsPro && (m.type === 'pro' || m.type === 'max')) return true;
    if (needsCode && (m.type === 'code' || m.type === 'max')) return true;
    return false;
  });
  
  if (!match) match = models[0]; // best available text
  return match;
};
