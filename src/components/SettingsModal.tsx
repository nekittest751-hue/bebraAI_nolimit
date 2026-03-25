import { X, Moon, Sun, Monitor, GitBranch, Trash2, Check } from 'lucide-react';
import { useState } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  onClearMemory: () => void;
}

export function SettingsModal({ isOpen, onClose, theme, setTheme, onClearMemory }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'appearance' | 'integrations'>('general');
  const [githubConnected, setGithubConnected] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="theme-modal border theme-border rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col h-[600px] max-h-[90vh]">
        <div className="flex items-center justify-between p-5 border-b theme-border">
          <h2 className="text-xl font-bold theme-text-primary">Настройки</h2>
          <button onClick={onClose} className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-[#333] transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div className="w-48 border-r theme-border p-3 flex flex-col gap-1">
            <button
              onClick={() => setActiveTab('general')}
              className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'general' ? 'bg-[#333] text-white' : 'text-gray-400 hover:bg-[#2a2a2a] hover:text-gray-200'}`}
            >
              Основные
            </button>
            <button
              onClick={() => setActiveTab('appearance')}
              className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'appearance' ? 'bg-[#333] text-white' : 'text-gray-400 hover:bg-[#2a2a2a] hover:text-gray-200'}`}
            >
              Внешний вид
            </button>
            <button
              onClick={() => setActiveTab('integrations')}
              className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'integrations' ? 'bg-[#333] text-white' : 'text-gray-400 hover:bg-[#2a2a2a] hover:text-gray-200'}`}
            >
              Интеграции
            </button>
          </div>

          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium theme-text-primary mb-1">Память системы</h3>
                  <p className="text-sm text-gray-500 mb-4">Управление локальной памятью и историей чатов.</p>

                  <div className="p-4 border theme-border bg-[#222] rounded-xl flex items-center justify-between">
                    <div>
                      <div className="font-medium text-red-400">Сбросить память (Clear Memory)</div>
                      <div className="text-xs text-gray-500 mt-1">Удалить все чаты и забыть контекст</div>
                    </div>
                    <button
                      onClick={onClearMemory}
                      className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
                    >
                      <Trash2 size={16} /> Очистить
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium theme-text-primary mb-1">Тема оформления</h3>
                  <p className="text-sm text-gray-500 mb-4">Настройте внешний вид приложения bebraAI.</p>

                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setTheme('light')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-blue-500 bg-blue-500/10' : 'border-[#333] hover:border-[#444] bg-[#222]'}`}
                    >
                      <Sun size={24} className={theme === 'light' ? 'text-blue-500' : 'text-gray-400'} />
                      <span className={`text-sm font-medium ${theme === 'light' ? 'text-blue-500' : 'text-gray-400'}`}>Светлая</span>
                    </button>

                    <button
                      onClick={() => setTheme('dark')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-blue-500 bg-blue-500/10' : 'border-[#333] hover:border-[#444] bg-[#222]'}`}
                    >
                      <Moon size={24} className={theme === 'dark' ? 'text-blue-500' : 'text-gray-400'} />
                      <span className={`text-sm font-medium ${theme === 'dark' ? 'text-blue-500' : 'text-gray-400'}`}>Темная</span>
                    </button>

                    <button
                      onClick={() => setTheme('system')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${theme === 'system' ? 'border-blue-500 bg-blue-500/10' : 'border-[#333] hover:border-[#444] bg-[#222]'}`}
                    >
                      <Monitor size={24} className={theme === 'system' ? 'text-blue-500' : 'text-gray-400'} />
                      <span className={`text-sm font-medium ${theme === 'system' ? 'text-blue-500' : 'text-gray-400'}`}>Системная</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'integrations' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium theme-text-primary mb-1">Подключенные аккаунты</h3>
                  <p className="text-sm text-gray-500 mb-4">Подключите сторонние сервисы для расширения возможностей bebraAI.</p>

                  <div className="p-4 border theme-border bg-[#222] rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-[#333] rounded-lg text-white">
                        <GitBranch size={24} />
                      </div>
                      <div>
                        <div className="font-medium theme-text-primary">GitHub</div>
                        <div className="text-xs text-gray-500 mt-1">Анализ репозиториев и коммитов</div>
                      </div>
                    </div>
                    <button
                      onClick={() => setGithubConnected(!githubConnected)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${githubConnected ? 'bg-[#333] text-gray-300 hover:bg-[#444]' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                    >
                      {githubConnected ? <><Check size={16} /> Подключено</> : 'Подключить'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
