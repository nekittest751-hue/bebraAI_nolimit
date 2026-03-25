import { Subscription, ModelMode } from './types';

type Intent =
  | 'training'
  | 'code'
  | 'bugfix'
  | 'site'
  | 'game'
  | 'architecture'
  | 'chatbot'
  | 'general';

type ModelTone = 'compact' | 'friendly' | 'structured' | 'code-first' | 'architect' | 'maximal' | 'experimental';

interface ModelProfile {
  title: string;
  tone: ModelTone;
  strengths: string[];
  intro: string[];
  outro: string[];
}

const MODEL_PROFILES: Record<string, ModelProfile> = {
  'bebra-1.0-mini': {
    title: 'bebraAI 1.0 mini',
    tone: 'compact',
    strengths: ['быстрый ответ', 'простая логика', 'короткие подсказки'],
    intro: ['Коротко и по делу:', 'Вот самый простой вариант:', 'Сразу к сути:'],
    outro: ['Если хочешь, я могу сразу упростить это ещё сильнее.', 'Могу собрать ещё более короткую версию.'],
  },
  'bebra-1.0': {
    title: 'bebraAI 1.0',
    tone: 'friendly',
    strengths: ['понятные объяснения', 'базовые ответы', 'пошаговая подача'],
    intro: ['Давай разберём это спокойно:', 'Вот рабочий базовый вариант:', 'Сделаем по шагам:'],
    outro: ['Могу сразу адаптировать это под твой проект.', 'Если нужно, превращу это в готовый шаблон.'],
  },
  'bebra-1.1': {
    title: 'bebraAI 1.1',
    tone: 'structured',
    strengths: ['структура', 'логика', 'чёткие этапы'],
    intro: ['Ниже — структурированный вариант:', 'Собрал ответ по блокам:', 'Разложил задачу на части:'],
    outro: ['Могу докрутить это под твою bebraAI.', 'Если надо, сделаю ещё и версию для продакшена.'],
  },
  'bebra-1.1-code': {
    title: 'bebraAI 1.1 code',
    tone: 'code-first',
    strengths: ['код', 'исправление багов', 'готовые функции'],
    intro: ['Вот кодовый вариант:', 'Сразу даю рабочий фрагмент:', 'Собрал решение в коде:'],
    outro: ['Могу ещё добавить тесты или сделать версию для Render.', 'Если хочешь, добью это до полного файла.'],
  },
  'bebra-1.1-pro': {
    title: 'bebraAI 1.1 pro',
    tone: 'architect',
    strengths: ['архитектура', 'многошаговый план', 'trade-offs'],
    intro: ['Смотрю на задачу как на проект:', 'Вот профессиональный разбор:', 'Делаю разбор через архитектуру:'],
    outro: ['Могу дальше разложить это по модулям.', 'Если надо, сразу перейду к продуманной схеме файлов.'],
  },
  'bebra-1.2': {
    title: 'bebraAI 1.2',
    tone: 'structured',
    strengths: ['более длинный ответ', 'детали', 'универсальность'],
    intro: ['Сделал более полный ответ:', 'Вот расширенная версия:', 'Собрал ответ без лишней воды:'],
    outro: ['Могу собрать это под твой стек.', 'Если хочешь, добавлю ещё пример на TypeScript.'],
  },
  'bebra-1.2-code-preview': {
    title: 'bebraAI 1.2 code preview',
    tone: 'code-first',
    strengths: ['полные примеры', 'компоненты', 'улучшение кода'],
    intro: ['Вот более сильная кодовая версия:', 'Собрал полноценный пример:', 'Держи рабочий вариант с кодом:'],
    outro: ['Могу сразу разделить это на файлы.', 'Если нужно, добавлю обработку ошибок и состояния.'],
  },
  'bebra-1.2-code-max-preview': {
    title: 'bebraAI 1.2 code max preview',
    tone: 'maximal',
    strengths: ['полный проект', 'стабильность', 'много файлов'],
    intro: ['Собрал проектный ответ:', 'Вот уже почти готовый модуль:', 'Держи расширенную сборку:'],
    outro: ['Могу разбить это на отдельные файлы.', 'Если надо, добью до полноценной структуры проекта.'],
  },
  'bebra-1.3-mini-preview': {
    title: 'bebraAI 1.3 mini preview',
    tone: 'experimental',
    strengths: ['быстрое мышление', 'необычные идеи', 'короткая генерация'],
    intro: ['Экспериментальный взгляд:', 'Вот свежий вариант:', 'Пробую более быстрый формат:'],
    outro: ['Могу сделать ещё более смелую версию.', 'Если хочешь, превращу это в шаблон для будущих ответов.'],
  },
  'bebra-neo': {
    title: 'bebraAI Neo 1.3 mini',
    tone: 'experimental',
    strengths: ['нестандартные решения', 'быстрые правки', 'агрессивная генерация'],
    intro: ['Neo-режим включён:', 'Собрал нестандартный вариант:', 'Пробую более мощную сборку:'],
    outro: ['Могу ещё сильнее упростить или, наоборот, сделать жёстче.', 'Если надо, сразу дам версию под multi-agent workflow.'],
  },
};

const DEFAULT_PROFILE: ModelProfile = {
  title: 'bebraAI',
  tone: 'friendly',
  strengths: ['универсальные ответы'],
  intro: ['Вот ответ:', 'Давай разберёмся:', 'Собрал вариант:'],
  outro: ['Могу адаптировать под твой проект.', 'Если хочешь, сделаю следующую итерацию.'],
};

const SUB_QUALITY: Record<Subscription, number> = {
  FREE: 1,
  NORMAL: 2,
  PRO: 3,
  MAX: 4,
};

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickOne<T>(items: T[], seed: number): T {
  return items[Math.abs(seed) % items.length];
}

function cleanPrompt(prompt: string): string {
  return prompt
    .replace(/\[File Attached:[\s\S]*?\]\n```[\s\S]*?```/g, '')
    .replace(/\[File Attached:[^\]]+\]/g, '')
    .trim();
}

function detectIntent(prompt: string): Intent {
  const p = prompt.toLowerCase();

  if (p.includes('обуч') || p.includes('нейросет') || p.includes('ml инженер') || p.includes('dataset') || p.includes('данн')) {
    return 'training';
  }
  if (p.includes('ошибк') || p.includes('bug') || p.includes('fix') || p.includes('слом') || p.includes('баг')) {
    return 'bugfix';
  }
  if (p.includes('архитект') || p.includes('system design') || p.includes('структур') || p.includes('конвейер') || p.includes('pipeline')) {
    return 'architecture';
  }
  if (p.includes('сайт') || p.includes('landing') || p.includes('frontend') || p.includes('ui') || p.includes('интерфейс')) {
    return 'site';
  }
  if (p.includes('игр') || p.includes('game') || p.includes('змейк')) {
    return 'game';
  }
  if (p.includes('код') || p.includes('react') || p.includes('html') || p.includes('typescript') || p.includes('python') || p.includes('js') || p.includes('javascript')) {
    return 'code';
  }
  if (p.includes('чат') || p.includes('assistant') || p.includes('бот') || p.includes('dialog') || p.includes('генер')) {
    return 'chatbot';
  }
  return 'general';
}

function extractTargetTech(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.includes('python')) return 'Python';
  if (p.includes('typescript')) return 'TypeScript';
  if (p.includes('javascript') || p.includes('js')) return 'JavaScript';
  if (p.includes('react')) return 'React';
  if (p.includes('html')) return 'HTML/CSS/JS';
  if (p.includes('node')) return 'Node.js';
  return 'универсальном стеке';
}

function summaryFromPrompt(prompt: string, limit = 140): string {
  const cleaned = cleanPrompt(prompt).replace(/\s+/g, ' ').trim();
  if (cleaned.length <= limit) return cleaned;
  return cleaned.slice(0, limit - 1).trimEnd() + '…';
}

function getModelProfile(modelId: string): ModelProfile {
  return MODEL_PROFILES[modelId] ?? DEFAULT_PROFILE;
}

function formatHeader(profile: ModelProfile, prompt: string, subscription: Subscription): string {
  const seed = hashString(`${profile.title}|${prompt}`);
  const intro = pickOne(profile.intro, seed);
  const quality = SUB_QUALITY[subscription];
  const detail = quality >= 3 ? 'высокая' : quality === 2 ? 'средняя' : 'базовая';
  return `${intro} \n\n**Модель:** ${profile.title}\n**Режим:** ${profile.tone}\n**Детализация:** ${detail}`;
}

function buildTrainingAnswer(profile: ModelProfile, prompt: string, subscription: Subscription, modes: ModelMode[]): string {
  const tech = extractTargetTech(prompt);
  const quality = SUB_QUALITY[subscription];
  const seed = hashString(`${profile.title}|training|${prompt}`);
  const styleLead = pickOne([
    'Для реального обучения тебе нужен датасет, код обучения и проверка качества.',
    'Тут важно разделить: данные, обучение и генерацию — это три разные части.',
    'Сделаем это как нормальный ML-пайплайн, а не просто как чатовый текст.'
  ], seed);

  const steps = [
    '1. Собери примеры в формате `prompt -> response`.',
    '2. Очисти и нормализуй данные.',
    '3. Возьми готовую модель и дообучи её.',
    '4. Проверь качество на тестовых примерах.',
  ];

  const codeBlock = tech === 'Python'
    ? `\n\n\`\`\`python\nfrom transformers import AutoTokenizer, AutoModelForCausalLM\n\nmodel_name = \"distilgpt2\"\ntokenizer = AutoTokenizer.from_pretrained(model_name)\nmodel = AutoModelForCausalLM.from_pretrained(model_name)\n\n# дальше подключаешь свой датасет и train loop\n\`\`\``
    : `\n\n\`\`\`python\n# Базовый шаблон для обучения\n# Сначала подготовь данные, потом запускай fine-tuning\n\`\`\``;

  const extra = modes.includes('thinking') ? '\n\n🧠 Я бы начал с маленькой модели и маленького датасета.' : '';
  const detailTail = quality >= 3
    ? '\n\nЕсли хочешь, я могу сразу превратить это в `train.py`, `data.jsonl` и `generate.py`.'
    : '\n\nЛучше сначала проверить на 100–500 примерах, потом масштабировать.';

  return `${formatHeader(profile, prompt, subscription)}\n\n${styleLead}\n\n${steps.join('\n')}\n\n**Для твоей задачи (${summaryFromPrompt(prompt, 90)}) я бы выбрал стек: ${tech}.**${codeBlock}${extra}${detailTail}`;
}

function buildBugfixAnswer(profile: ModelProfile, prompt: string, subscription: Subscription): string {
  const seed = hashString(`${profile.title}|bugfix|${prompt}`);
  const fixStyle = pickOne([
    'Сначала проверь источник состояния, потом момент, где оно сбрасывается.',
    'Проблема обычно не в интерфейсе, а в том, как обновляется состояние.',
    'Это похоже на баг жизненного цикла: ответ создаётся, но потом затирается.'
  ], seed);

  const code = `\n\n\`\`\`ts\n// при регенерации не удаляем сообщение, а заменяем его\nsetChats(prev => prev.map(chat => {\n  if (chat.id !== chatId) return chat;\n  return {\n    ...chat,\n    messages: chat.messages.map(msg =>\n      msg.id === oldAssistantId ? newAssistantMessage : msg\n    )\n  };\n}));\n\`\`\``;

  return `${formatHeader(profile, prompt, subscription)}\n\n${fixStyle}\n\n**Что проверять:**\n- где хранится список сообщений\n- не вызывается ли очистка состояния после генерации\n- не заменяется ли сообщение раньше времени\n- не сбрасывается ли тема/модель через эффект\n${code}\n\nЕсли хочешь, я могу сразу привязать это к твоему текущему файлу и показать точный patch.`;
}

function buildCodeAnswer(profile: ModelProfile, prompt: string, subscription: Subscription): string {
  const tech = extractTargetTech(prompt);
  const seed = hashString(`${profile.title}|code|${prompt}`);
  const flavor = pickOne([
    'Сделал компактный, но рабочий вариант.',
    'Ниже — версия, которую удобно расширять.',
    'Вот код, где уже есть логика, а не заглушка.'
  ], seed);

  const sample = tech === 'TypeScript' || tech === 'React'
    ? `

\`\`\`tsx
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>Clicks: {count}</button>
  );
}
\`\`\``
    : tech === 'Python'
      ? `

\`\`\`python
def generate(prompt: str) -> str:
    return f"Ответ на: {prompt}"
\`\`\``
      : `

\`\`\`js
function generate(prompt) {
  return 'Ответ на: ' + prompt;
}
\`\`\``;

  const tail = SUB_QUALITY[subscription] >= 3
    ? '\n\nМогу сразу разложить это по файлам, если нужен полноценный проект.'
    : '\n\nЕсли нужно, сделаю ещё более короткую версию.';

  return `${formatHeader(profile, prompt, subscription)}\n\n${flavor}\n\n**Цель:** ${summaryFromPrompt(prompt, 120)}\n**Стек:** ${tech}${sample}${tail}`;
}

function buildArchitectureAnswer(profile: ModelProfile, prompt: string, subscription: Subscription): string {
  const seed = hashString(`${profile.title}|arch|${prompt}`);
  const outline = pickOne([
    'Сначала ядро генерации, потом промпты, потом UI и сохранение истории.',
    'Правильный порядок: движок → хранилище → UI → качество ответов.',
    'Лучше строить это как конвейер из отдельных модулей, а не как один большой файл.'
  ], seed);

  return `${formatHeader(profile, prompt, subscription)}\n\n${outline}\n\n**Рекомендованная схема:**\n- Model router\n- Prompt builder\n- Response generator\n- Message history\n- Settings/theme store\n\n**Для bebraAI** я бы разделил модели на три слоя:\n1. mini — короткие ответы\n2. code — код и исправления\n3. pro/max — архитектура и полноценные проекты\n\nЕсли хочешь, я могу превратить это в реальную структуру файлов.`;
}

function buildSiteAnswer(profile: ModelProfile, prompt: string, subscription: Subscription): string {
  const seed = hashString(`${profile.title}|site|${prompt}`);
  const style = pickOne([
    'Делаю аккуратный интерфейс с минимальным количеством лишнего.',
    'Ставлю упор на читаемость и быстрый старт.',
    'Лучше собрать интерфейс вокруг состояния, а не вокруг декора.'
  ], seed);

  return `${formatHeader(profile, prompt, subscription)}\n\n${style}\n\n**Структура страницы:**\n- header\n- chat area\n- sidebar\n- composer\n- settings modal\n\n**Что важно для твоего проекта:**\n- сохранить состояние темы\n- не ломать историю сообщений\n- не перегружать интерфейс сразу всеми фишками\n\nМогу сразу собрать тебе чистый UI-шаблон под эту логику.`;
}

function buildGameAnswer(profile: ModelProfile, prompt: string, subscription: Subscription): string {
  return `${formatHeader(profile, prompt, subscription)}\n\nВот лучше идти от простого каркаса:\n\n\`\`\`html\n<canvas id=\"game\"></canvas>\n<script>\nconst canvas = document.getElementById('game');\nconst ctx = canvas.getContext('2d');\n// render loop + input + state\n</script>\n\`\`\`\n\nЕсли хочешь, я могу сделать и версию с автоперезапуском, счётом и коллизиями.`;
}

function buildChatbotAnswer(profile: ModelProfile, prompt: string, subscription: Subscription, modes: ModelMode[]): string {
  const quality = SUB_QUALITY[subscription];
  const style = quality >= 3 ? 'более глубокий' : 'базовый';
  const hint = modes.includes('thinking') ? '\n\n🧠 Режим размышления добавляет структуру и проверку ответа.' : '';

  return `${formatHeader(profile, prompt, subscription)}\n\nЭто уже хороший запрос для собственного ассистента.\n\n**Что нужно для chat-bot:**\n- история сообщений\n- router моделей\n- генератор ответа\n- память/контекст\n- сохранение настроек\n\n**${style} план:**\n1. Сначала сделать стабильную генерацию.\n2. Потом добавить разные роли моделей.\n3. Потом уже подключить обучение или API.${hint}\n\nМогу собрать для тебя шаблон диалогового движка.`;
}

function buildGeneralAnswer(profile: ModelProfile, prompt: string, subscription: Subscription, modes: ModelMode[]): string {
  const seed = hashString(`${profile.title}|general|${prompt}`);
  const outro = pickOne(profile.outro, seed);
  const quality = SUB_QUALITY[subscription];
  const detail = quality >= 3 ? 'подробный' : quality === 2 ? 'средний' : 'короткий';

  let core = `Я понял запрос: **${summaryFromPrompt(prompt, 120)}**.\n\nМодель ${profile.title} сгенерировала ${detail} ответ в стиле ${profile.tone}.`;
  if (modes.includes('thinking')) core += '\n\n🧠 Я сначала разобрал смысл запроса, а потом собрал ответ.';
  if (modes.includes('search')) core += '\n\n🌐 Режим поиска включён: я бы сверил факты с актуальным источником.';

  return `${formatHeader(profile, prompt, subscription)}\n\n${core}\n\n**Сильные стороны этой модели:** ${profile.strengths.join(', ')}\n\n${outro}`;
}

export const generateAIResponse = (
  prompt: string,
  modelId: string,
  subscription: Subscription,
  modes: ModelMode[]
): string => {
  const profile = getModelProfile(modelId);
  const intent = detectIntent(prompt);
  const p = cleanPrompt(prompt);

  switch (intent) {
    case 'training':
      return buildTrainingAnswer(profile, p, subscription, modes);
    case 'bugfix':
      return buildBugfixAnswer(profile, p, subscription);
    case 'code':
      return buildCodeAnswer(profile, p, subscription);
    case 'architecture':
      return buildArchitectureAnswer(profile, p, subscription);
    case 'site':
      return buildSiteAnswer(profile, p, subscription);
    case 'game':
      return buildGameAnswer(profile, p, subscription);
    case 'chatbot':
      return buildChatbotAnswer(profile, p, subscription, modes);
    default:
      return buildGeneralAnswer(profile, p, subscription, modes);
  }
};
