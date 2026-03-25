import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Bot, Send, FileText, BrainCircuit, Globe, Webhook, ChevronDown, Check } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { ChatMessage } from './components/ChatMessage';
import { generateAIResponse } from './engine';
import { MODELS, SUBSCRIPTIONS } from './models';
import { Chat, Message, ModelMode, Subscription, AttachedFile, Model } from './types';
import { SettingsModal } from './components/SettingsModal';

const THEME_STORAGE_KEY = 'bebraai-theme';

const isValidTheme = (value: string | null): value is 'light' | 'dark' | 'system' =>
  value === 'light' || value === 'dark' || value === 'system';

const getSystemPrefersDark = () =>
  typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : true;

const buildInternalPrompt = (input: string, attachedFiles: AttachedFile[]) => {
  let internalPrompt = input;
  if (attachedFiles.length > 0) {
    internalPrompt += '\n' + attachedFiles.map((f) => `[File Attached: ${f.name}]\n\`\`\`\n${f.content.slice(0, 500)}...\n\`\`\``).join('\n');
  }
  return internalPrompt;
};

const buildAssistantMessage = ({
  prompt,
  model,
  subscription,
  modes,
}: {
  prompt: string;
  model: Model;
  subscription: Subscription;
  modes: ModelMode[];
}): Message => {
  const finalModes = [...modes];
  const isSplit = finalModes.includes('split');

  let responseContent = generateAIResponse(prompt, model.id, subscription, finalModes);
  let splitContent: [string, string] | undefined;
  let thoughtProcess: string | undefined;
  let searchQuery: string | undefined;

  if (finalModes.includes('thinking')) {
    thoughtProcess = 'Анализирую запрос...\nРазбиваю на подзадачи...\nФормирую ответ и проверяю свой код...';
  }

  if (finalModes.includes('search')) {
    const shortQuery = prompt.slice(0, 30);
    searchQuery = `Поиск информации по запросу: "${shortQuery}..."`;
    responseContent = `*Найдены актуальные данные из сети...*\n\n${responseContent}`;
  }

  if (isSplit) {
    splitContent = [
      responseContent,
      'Альтернативный подход от ' + model.name + ':\n\n' + generateAIResponse(prompt + ' [Покажи другой подход]', model.id, subscription, finalModes),
    ];
    responseContent = 'Сгенерировано 2 варианта ответа. Выберите лучший:';
  }

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role: 'assistant',
    content: responseContent,
    model: model.name,
    modelId: model.id,
    subscription,
    mode: finalModes[finalModes.length - 1],
    splitContent,
    thoughtProcess,
    searchQuery,
    generationPrompt: prompt,
    generationModes: finalModes,
    timestamp: Date.now(),
  };
};

export default function App() {
  const [chats, setChats] = useState<Chat[]>([
    { id: '1', title: 'New Conversation', messages: [], updatedAt: Date.now() },
  ]);
  const [currentChatId, setCurrentChatId] = useState<string>('1');
  const [subscription, setSubscription] = useState<Subscription>('NORMAL');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(saved) ? saved : 'dark';
  });
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(getSystemPrefersDark);
  const [currentModelId, setCurrentModelId] = useState<string>('bebra-1.1');
  const [input, setInput] = useState('');
  const [modes, setModes] = useState<ModelMode[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidTheme(savedTheme) && savedTheme !== theme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setSystemPrefersDark(media.matches);
    update();
    if (media.addEventListener) {
      media.addEventListener('change', update);
      return () => media.removeEventListener('change', update);
    }
    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  const resolvedTheme = theme === 'system' ? (systemPrefersDark ? 'dark' : 'light') : theme;

  useEffect(() => {
    const root = window.document.documentElement;
    root.dataset.theme = theme;
    root.dataset.resolvedTheme = resolvedTheme;
    root.classList.toggle('dark', resolvedTheme === 'dark');
    root.classList.toggle('light', resolvedTheme === 'light');
  }, [theme, resolvedTheme]);

  const availableModels = useMemo(
    () => MODELS.filter((m) => SUBSCRIPTIONS[subscription].maxLevel >= SUBSCRIPTIONS[m.minSubscription].maxLevel),
    [subscription],
  );

  const currentModel = useMemo(
    () => MODELS.find((m) => m.id === currentModelId) ?? availableModels[0] ?? MODELS[0],
    [availableModels, currentModelId],
  );

  const currentChat = chats.find((c) => c.id === currentChatId) || chats[0];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentChat?.messages]);

  useEffect(() => {
    if (!availableModels.find((m) => m.id === currentModelId) && availableModels[0]) {
      setCurrentModelId(availableModels[0].id);
    }
  }, [availableModels, currentModelId]);

  const toggleMode = (mode: ModelMode) => {
    if (mode === 'upload') {
      fileInputRef.current?.click();
      return;
    }
    setModes((prev) => (prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]));
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setAttachedFiles((prev) => [...prev, { name: file.name, content: text }]);
      };
      reader.readAsText(file);
    }
    e.target.value = '';
  };

  const appendAssistantMessage = (
    chatId: string,
    assistantMessage: Message,
    replaceMessageId?: string,
    replaceIndex?: number,
  ) => {
    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id !== chatId) return chat;

        if (replaceMessageId) {
          return {
            ...chat,
            messages: chat.messages.map((m) => (m.id === replaceMessageId ? assistantMessage : m)),
            updatedAt: Date.now(),
          };
        }

        if (typeof replaceIndex === 'number') {
          return {
            ...chat,
            messages: chat.messages.map((m, index) => (index === replaceIndex ? assistantMessage : m)),
            updatedAt: Date.now(),
          };
        }

        return { ...chat, messages: [...chat.messages, assistantMessage], updatedAt: Date.now() };
      }),
    );
  };

  const runGeneration = ({
    chatId,
    prompt,
    model,
    subscriptionSnapshot,
    modesSnapshot,
    replaceMessageId,
    replaceIndex,
    clearComposer = true,
  }: {
    chatId: string;
    prompt: string;
    model: Model;
    subscriptionSnapshot: Subscription;
    modesSnapshot: ModelMode[];
    replaceMessageId?: string;
    replaceIndex?: number;
    clearComposer?: boolean;
  }) => {
    let delay = 1000;
    if (modesSnapshot.includes('thinking')) delay += 2000;
    if (modesSnapshot.includes('search')) delay += 1500;
    if (modesSnapshot.includes('upload')) delay += 1000;
    if (modesSnapshot.includes('split')) delay += 2000;

    window.setTimeout(() => {
      const aiMsg = buildAssistantMessage({
        prompt,
        model,
        subscription: subscriptionSnapshot,
        modes: modesSnapshot,
      });
      appendAssistantMessage(chatId, aiMsg, replaceMessageId, replaceIndex);
      setIsGenerating(false);
      if (clearComposer) {
        setModes([]);
        setAttachedFiles([]);
      }
    }, delay);
  };

  const handleSend = () => {
    if ((!input.trim() && attachedFiles.length === 0) || isGenerating) return;

    const inputSnapshot = input;
    const attachedSnapshot = [...attachedFiles];
    const modesSnapshot = [...modes];
    const modelSnapshot = currentModel;
    const subscriptionSnapshot = subscription;
    const prompt = buildInternalPrompt(inputSnapshot, attachedSnapshot);

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputSnapshot,
      attachedFiles: attachedSnapshot.length > 0 ? attachedSnapshot : undefined,
      timestamp: Date.now(),
    };

    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id !== currentChatId) return chat;
        const titleText = inputSnapshot.trim()
          ? inputSnapshot
          : attachedSnapshot.length > 0
            ? 'Attached: ' + attachedSnapshot[0].name
            : 'New Conversation';
        return {
          ...chat,
          messages: [...chat.messages, userMsg],
          title: chat.messages.length === 0 ? titleText.slice(0, 30) + '...' : chat.title,
          updatedAt: Date.now(),
        };
      }),
    );

    setInput('');
    setIsGenerating(true);
    runGeneration({
      chatId: currentChatId,
      prompt,
      model: modelSnapshot,
      subscriptionSnapshot,
      modesSnapshot,
      clearComposer: true,
    });
  };

  const regenerateMessage = (messageIndex: number) => {
    if (isGenerating) return;

    const chat = chats.find((c) => c.id === currentChatId);
    if (!chat) return;

    const assistantMsg = chat.messages[messageIndex];
    const previousMsg = chat.messages[messageIndex - 1];
    if (!assistantMsg || assistantMsg.role !== 'assistant' || !previousMsg || previousMsg.role !== 'user') return;

    const prompt = assistantMsg.generationPrompt || previousMsg.content;
    const model = MODELS.find((m) => m.id === assistantMsg.modelId) ?? currentModel;
    const subscriptionSnapshot = assistantMsg.subscription ?? subscription;
    const modesSnapshot = assistantMsg.generationModes ?? [];

    setIsGenerating(true);
    runGeneration({
      chatId: currentChatId,
      prompt,
      model,
      subscriptionSnapshot,
      modesSnapshot,
      replaceMessageId: assistantMsg.id,
      replaceIndex: messageIndex,
      clearComposer: false,
    });
  };

  const createNewChat = () => {
    const newChat: Chat = { id: Date.now().toString(), title: 'New Conversation', messages: [], updatedAt: Date.now() };
    setChats((prev) => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
  };

  const deleteChat = (id: string) => {
    const remaining = chats.filter((c) => c.id !== id);
    if (remaining.length === 0) {
      const newChat: Chat = { id: Date.now().toString(), title: 'New Conversation', messages: [], updatedAt: Date.now() };
      setChats([newChat]);
      setCurrentChatId(newChat.id);
    } else {
      setChats(remaining);
      if (currentChatId === id) setCurrentChatId(remaining[0].id);
    }
  };

  return (
    <div className="flex h-screen theme-app font-sans">
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        setTheme={setTheme}
        onClearMemory={() => {
          setChats([{ id: '1', title: 'New Conversation', messages: [], updatedAt: Date.now() }]);
          setCurrentChatId('1');
          setIsSettingsOpen(false);
        }}
      />

      <Sidebar
        chats={chats}
        currentChatId={currentChatId}
        onSelectChat={setCurrentChatId}
        onNewChat={createNewChat}
        onDeleteChat={deleteChat}
        subscription={subscription}
        onChangeSubscription={setSubscription}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <div className="flex-1 flex flex-col min-w-0 theme-panel relative">
        <header className="h-14 border-b theme-border flex items-center justify-between px-6 theme-panel z-10">
          <div className="relative">
            <button
              onClick={() => setIsModelDropdownOpen(!isModelDropdownOpen)}
              className="flex items-center gap-2 hover:bg-gray-800 px-3 py-1.5 rounded-lg transition-colors font-semibold text-lg theme-text-primary"
            >
              {currentModel.name}
              <ChevronDown size={18} className="text-gray-500" />
            </button>

            {isModelDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsModelDropdownOpen(false)} />
                <div className="absolute top-full left-0 mt-2 w-72 theme-modal border theme-border rounded-xl shadow-2xl z-20 overflow-hidden">
                  <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider bg-[var(--surface-bg)]">
                    Available Models ({subscription})
                  </div>
                  <div className="p-1 max-h-[300px] overflow-y-auto">
                    {availableModels.map((model) => (
                      <button
                        key={model.id}
                        onClick={() => {
                          setCurrentModelId(model.id);
                          setIsModelDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#3D3D3D] flex items-center justify-between group transition-colors"
                      >
                        <div>
                          <div className="text-sm font-medium theme-text-primary">{model.name}</div>
                          <div className="text-xs text-gray-500 mt-0.5">{model.description}</div>
                        </div>
                        {currentModelId === model.id && <Check size={16} className="text-blue-500" />}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Bot size={18} className="text-emerald-500" /> bebraAI Engine 1.3
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto relative">
          {currentChat.messages.length === 0 ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 opacity-50">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-green-500/20">
                <Bot size={32} className="text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-3 text-white">Чем могу помочь?</h1>
              <p className="text-gray-400 max-w-md">Загрузите файлы, чтобы обучить меня на вашем контексте, или просто задайте вопрос.</p>
            </div>
          ) : (
            <div className="pb-32">
              {currentChat.messages.map((msg, index) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  onRegenerate={index === currentChat.messages.length - 1 && msg.role === 'assistant' ? () => regenerateMessage(index) : undefined}
                />
              ))}

              {isGenerating && (
                <div className="w-full py-6 bg-[var(--surface-2-bg)]">
                  <div className="max-w-4xl mx-auto px-4 flex gap-6">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot size={18} className="text-white" />
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>

        <div className="absolute bottom-0 w-full left-0 bg-gradient-to-t from-[var(--panel-bg)] via-[var(--panel-bg)] to-transparent pt-10 pb-6 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center gap-2 mb-3 px-1">
              <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />

              <button
                onClick={() => toggleMode('thinking')}
                className={'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ' + (modes.includes('thinking') ? 'bg-purple-500/10 border-purple-500/50 text-purple-400' : 'bg-[#2A2A2A] border-gray-700 text-gray-400 hover:text-gray-300')}
              >
                <BrainCircuit size={14} /> Think
              </button>

              <button
                onClick={() => toggleMode('search')}
                className={'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ' + (modes.includes('search') ? 'bg-blue-500/10 border-blue-500/50 text-blue-400' : 'bg-[#2A2A2A] border-gray-700 text-gray-400 hover:text-gray-300')}
              >
                <Globe size={14} /> Search
              </button>

              <button
                onClick={() => toggleMode('upload')}
                className={'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ' + (modes.includes('upload') ? 'bg-green-500/10 border-green-500/50 text-green-400' : 'bg-[#2A2A2A] border-gray-700 text-gray-400 hover:text-gray-300')}
              >
                <FileText size={14} /> File
              </button>

              <div className="h-4 w-px bg-gray-700 mx-1 hidden sm:block"></div>

              <button
                onClick={() => toggleMode('split')}
                className={'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ' + (modes.includes('split') ? 'bg-yellow-500/10 border-yellow-500/50 text-yellow-400' : 'bg-[#2A2A2A] border-gray-700 text-gray-400 hover:text-gray-300')}
              >
                <Webhook size={14} /> Split (2 Gen)
              </button>
            </div>

            <div className="relative flex flex-col bg-[var(--input-bg)] rounded-2xl border theme-border shadow-xl focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all overflow-hidden">
              {attachedFiles.length > 0 && (
                <div className="flex flex-wrap gap-2 px-4 pt-3 pb-1 border-b theme-border-soft bg-[var(--input-bg)]">
                  {attachedFiles.map((file, i) => (
                    <div key={i} className="flex items-center gap-2 bg-[var(--surface-2-bg)] border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300">
                      <FileText size={14} className="text-blue-400" />
                      <span className="truncate max-w-[150px]">{file.name}</span>
                      <button
                        onClick={() => setAttachedFiles((prev) => prev.filter((_, idx) => idx !== i))}
                        className="text-gray-500 hover:text-red-400 ml-1"
                        title="Remove file"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="relative flex items-end w-full">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={isGenerating ? 'Система генерирует ответ...' : 'Message bebraAI...'}
                  disabled={isGenerating}
                  className="w-full max-h-64 min-h-[56px] py-4 pl-4 pr-12 bg-transparent theme-text-primary placeholder-gray-500 focus:outline-none resize-none disabled:opacity-50"
                  style={{ height: input.split('\n').length > 1 ? '120px' : '56px' }}
                />
                <button
                  onClick={handleSend}
                  disabled={(!input.trim() && attachedFiles.length === 0) || isGenerating}
                  className="absolute right-3 bottom-3 p-2 bg-white text-black rounded-xl hover:bg-gray-200 disabled:bg-gray-700 disabled:text-gray-500 transition-colors"
                >
                  <Send size={18} className="ml-0.5" />
                </button>
              </div>
            </div>
            <div className="text-center mt-2 text-[11px] text-gray-500">bebraAI can make mistakes. Consider verifying important information.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
