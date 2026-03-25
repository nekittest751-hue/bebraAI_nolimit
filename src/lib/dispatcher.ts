export type Subscription = 'FREE' | 'NORMAL' | 'PRO' | 'MAX';
export type Mode = 'thinking' | 'code' | 'debug' | 'fast' | 'standard';

export interface DispatchResponse {
  model: string;
  subscription: Subscription;
  mode: Mode;
  response: string;
}

export function dispatchSystem(prompt: string, userSub: Subscription): DispatchResponse {
  const p = prompt.toLowerCase();
  
  let complexity: 'simple' | 'code' | 'debug' | 'project' | 'architecture' = 'simple';
  
  if (p.includes('архитектур') || p.includes('architecture') || p.includes('system design')) {
    complexity = 'architecture';
  } else if (p.includes('проект') || p.includes('project') || p.includes('full app')) {
    complexity = 'project';
  } else if (p.includes('ошибк') || p.includes('error') || p.includes('bug') || p.includes('fix')) {
    complexity = 'debug';
  } else if (p.includes('код') || p.includes('code') || p.includes('функци') || p.includes('react') || p.includes('html')) {
    complexity = 'code';
  } else if (p.length > 100) {
    complexity = 'project'; // fallback for long prompts
  }

  let selectedModel = '';
  let selectedMode: Mode = 'standard';
  
  // Model selection logic based on complexity and subscription tier
  if (complexity === 'architecture') {
    selectedMode = 'thinking';
    if (userSub === 'MAX') selectedModel = 'bebraAI 1.2 code max preview';
    else if (userSub === 'PRO') selectedModel = 'bebraAI 1.2';
    else if (userSub === 'NORMAL') selectedModel = 'bebraAI 1.1';
    else selectedModel = 'bebraAI 1.0';
  } else if (complexity === 'project') {
    selectedMode = 'thinking';
    if (userSub === 'MAX') selectedModel = 'bebraAI 1.2 code max preview';
    else if (userSub === 'PRO') selectedModel = 'bebraAI 1.1 pro';
    else if (userSub === 'NORMAL') selectedModel = 'bebraAI 1.1 code';
    else selectedModel = 'bebraAI 1.0';
  } else if (complexity === 'code') {
    selectedMode = 'code';
    if (userSub === 'MAX') selectedModel = 'bebraAI 1.2 code max preview';
    else if (userSub === 'PRO') selectedModel = 'bebraAI 1.2 code preview';
    else if (userSub === 'NORMAL') selectedModel = 'bebraAI 1.1 code';
    else selectedModel = 'bebraAI 1.0 mini'; // Code might be bad on FREE
  } else if (complexity === 'debug') {
    selectedMode = 'debug';
    if (userSub === 'MAX') selectedModel = 'bebraAI Neo 1.3 mini'; // Fast debug
    else if (userSub === 'PRO') selectedModel = 'bebraAI 1.2 code preview';
    else if (userSub === 'NORMAL') selectedModel = 'bebraAI 1.1 code';
    else selectedModel = 'bebraAI 1.0';
  } else {
    // simple
    selectedMode = 'fast';
    if (userSub === 'MAX') selectedModel = 'bebraAI 1.3 mini preview';
    else if (userSub === 'PRO') selectedModel = 'bebraAI 1.2';
    else if (userSub === 'NORMAL') selectedModel = 'bebraAI 1.1';
    else selectedModel = 'bebraAI 1.0 mini';
  }

  // Generate simulated text based on complexity and selected tier
  let simulatedText = '';

  if (complexity === 'project') {
    if (userSub === 'FREE' || userSub === 'NORMAL') {
      simulatedText = `⚠️ **Внимание:** Для полноценной генерации сложного проекта без заглушек рекомендуется подписка **PRO** или **MAX**.\n\nТекущая модель (${selectedModel}) сгенерирует базовую структуру.\n\n\`\`\`bash\n# Структура проекта\napp/\n├── src/index.js\n└── package.json\n\`\`\`\n\n*(Это упрощенная версия из-за ограничений вашей подписки)*`;
    } else {
      simulatedText = `🚀 **Генерация полного проекта (Без заглушек)**\n\n\`\`\`bash\n# Архитектура проекта (сгенерировано ${selectedModel})\nbebra-app/\n├── src/\n│   ├── components/\n│   │   ├── Header.tsx\n│   │   └── App.tsx\n│   ├── lib/\n│   │   └── utils.ts\n│   └── main.tsx\n├── package.json\n└── README.md\n\`\`\`\n\n**README.md**\n\`\`\`markdown\n# Full Project Init\nУстановка зависимостей: \`npm install\`\nЗапуск: \`npm run dev\`\n\`\`\`\n\n**src/App.tsx**\n\`\`\`tsx\nimport React from 'react';\n\nexport default function App() {\n  return (\n    <div className="p-4">\n      <h1 className="text-2xl font-bold">Bebra Project Generated!</h1>\n      <p>This is a complete functional implementation without stubs.</p>\n    </div>\n  );\n}\n\`\`\`\n\n**package.json**\n\`\`\`json\n{\n  "name": "bebra-app",\n  "version": "1.0.0",\n  "dependencies": {\n    "react": "^18.2.0"\n  }\n}\n\`\`\`\n\n*Модель ${selectedModel} в режиме \`${selectedMode}\` завершила генерацию всех файлов проекта.*`;
    }
  } else if (complexity === 'architecture') {
    if (userSub === 'MAX' || userSub === 'PRO') {
      simulatedText = `🧠 **Глубокий анализ архитектуры (Режим: ${selectedMode}):**\n\n**Выбор стека:**\n- **Frontend:** React 18, Vite, Tailwind CSS (высокая скорость сборки и рендеринга)\n- **State Management:** Zustand (минимальный overhead по сравнению с Redux)\n- **Backend:** Node.js (Express/NestJS) или Go для высоконагруженных микросервисов.\n- **База данных:** PostgreSQL (основная) + Redis (кэширование сессий и частых запросов).\n\n**Обоснование модели ${selectedModel}:**\nДанная архитектура обеспечивает горизонтальное масштабирование и отказоустойчивость, что критично для современных Enterprise решений.`;
    } else {
      simulatedText = `Модель ${selectedModel} предлагает базовую монолитную архитектуру (React + Express). Для проектирования масштабируемых микросервисных систем перейдите на подписку PRO или MAX.`;
    }
  } else if (complexity === 'debug') {
    simulatedText = `🐛 **Анализ ошибки (Режим: ${selectedMode}):**\nПохоже, в вашем коде возникает исключение или логическая ошибка. \n\n**Решение:**\nВместо жесткой привязки к типам, используйте опциональную цепочку (optional chaining) или строгую проверку.\n\n\`\`\`javascript\n// Было (потенциальная ошибка):\nconst value = data.user.profile.name;\n\n// Стало (безопасный доступ):\nconst value = data?.user?.profile?.name ?? 'Anonymous';\n\`\`\`\n\n*Модель ${selectedModel} успешно изолировала проблему.*`;
  } else if (complexity === 'code') {
    simulatedText = `💻 **Генерация кода (Режим: ${selectedMode}):**\n\n\`\`\`typescript\n// Оптимизированный компонент (${selectedModel})\nimport React, { useState } from 'react';\n\nexport function OptimizedComponent() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <button \n      onClick={() => setCount(prev => prev + 1)}\n      className="px-4 py-2 bg-blue-500 text-white rounded"\n    >\n      Clicks: {count}\n    </button>\n  );\n}\n\`\`\`\n\nКод полностью готов к интеграции в проект.`;
  } else {
    simulatedText = `⚡ **Ответ:** \nВаш запрос обработан моделью **${selectedModel}**.\nСистема работает в штатном режиме. Для сложных задач (кодинг, проекты, архитектура) используйте соответствующие промпты.`;
  }

  return {
    model: selectedModel,
    subscription: userSub,
    mode: selectedMode,
    response: simulatedText
  };
}