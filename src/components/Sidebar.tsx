import { PlusCircle, MessageSquare, Trash2, Cpu, Sparkles, CreditCard, Flame, Settings } from 'lucide-react';
import { Chat, Subscription } from '../types';
import { SUBSCRIPTIONS } from '../models';

interface SidebarProps {
  chats: Chat[];
  currentChatId: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onDeleteChat: (id: string) => void;
  subscription: Subscription;
  onChangeSubscription: (sub: Subscription) => void;
  onOpenSettings: () => void;
}

export const Sidebar = ({
  chats,
  currentChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  subscription,
  onChangeSubscription,
  onOpenSettings,
}: SidebarProps) => {
  const getSubIcon = (sub: Subscription) => {
    switch (sub) {
      case 'FREE':
        return <Cpu size={14} className="text-gray-400" />;
      case 'NORMAL':
        return <CreditCard size={14} className="text-blue-400" />;
      case 'PRO':
        return <Sparkles size={14} className="text-purple-400" />;
      case 'MAX':
        return <Flame size={14} className="text-orange-500" />;
    }
  };

  return (
    <div className="w-64 theme-sidebar h-screen flex flex-col border-r theme-border flex-shrink-0">
      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg transition-colors font-medium text-sm"
        >
          <PlusCircle size={18} />
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        <div className="text-xs font-semibold theme-text-tertiary uppercase tracking-wider mb-3 px-1">Recent Chats</div>
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={
              'group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors ' +
              (currentChatId === chat.id
                ? 'bg-gray-800 text-white'
                : 'theme-text-secondary hover:bg-gray-800/50 hover:text-gray-200')
            }
            onClick={() => onSelectChat(chat.id)}
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <MessageSquare size={16} className="flex-shrink-0" />
              <span className="truncate text-sm">{chat.title}</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteChat(chat.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
        {chats.length === 0 && <div className="text-center text-sm text-gray-600 mt-6">No chats yet.</div>}
      </div>

      <div className="p-4 border-t theme-border bg-[var(--surface-2-bg)] flex-shrink-0">
        <div className="text-xs font-semibold theme-text-tertiary uppercase tracking-wider mb-3">Subscription (Simulation)</div>
        <div className="space-y-2">
          {(Object.keys(SUBSCRIPTIONS) as Subscription[]).map((sub) => (
            <button
              key={sub}
              onClick={() => onChangeSubscription(sub)}
              className={
                'w-full flex items-center gap-3 px-3 py-2 rounded-lg border text-sm transition-all ' +
                (subscription === sub
                  ? 'border-green-500/50 bg-green-500/10 text-white'
                  : 'border-gray-700/50 hover:bg-gray-800 text-gray-400')
              }
            >
              {getSubIcon(sub)}
              <span className="flex-1 text-left font-medium">{SUBSCRIPTIONS[sub].label}</span>
              {subscription === sub && <div className="w-2 h-2 rounded-full bg-green-500" />}
            </button>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t theme-border space-y-3">
          <button
            onClick={onOpenSettings}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <Settings size={16} />
            <span className="font-medium text-left flex-1">Настройки</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-gray-500 px-3">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            Local Engine Active (Offline)
          </div>
        </div>
      </div>
    </div>
  );
};
