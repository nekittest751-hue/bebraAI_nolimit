import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BrainCircuit, Globe, Bot, User, Code, Bug, Zap } from 'lucide-react';
import { ChatMessage } from '../lib/types';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export const MessageItem = ({ msg }: { msg: ChatMessage }) => {
  const isUser = msg.role === 'user';

  const renderContent = (content: string, model: string, mode?: string) => (
    <div className="flex flex-col gap-2 w-full">
      {!isUser && (
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1 flex-wrap">
          <Bot size={14} className="text-emerald-500" />
          <span className="bg-gray-100 px-2 py-0.5 rounded-full">{model}</span>
          {mode === 'thinking' && <span className="flex items-center gap-1 text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full"><BrainCircuit size={12}/> Thinking</span>}
          {mode === 'search' && <span className="flex items-center gap-1 text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full"><Globe size={12}/> Web Search</span>}
          {mode === 'code' && <span className="flex items-center gap-1 text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full"><Code size={12}/> Code Mode</span>}
          {mode === 'debug' && <span className="flex items-center gap-1 text-red-600 bg-red-50 px-2 py-0.5 rounded-full"><Bug size={12}/> Debug</span>}
        </div>
      )}
      
      {msg.fileName && (
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 p-2 rounded-lg text-xs font-semibold border border-emerald-100 mb-2 w-fit">
          📎 {msg.fileName} (Прикреплен)
        </div>
      )}

      <div className={clsx("prose prose-sm max-w-none text-gray-800", isUser && "text-white")}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, inline, className, children, ...props }: any) {
              const match = /language-(\w+)/.exec(className || '');
              return !inline && match ? (
                <div className="bg-gray-900 rounded-lg overflow-hidden my-4 border border-gray-800 text-gray-100 text-sm shadow-md">
                  <div className="bg-gray-800 px-3 py-1.5 text-xs text-gray-400 font-mono border-b border-gray-700 flex justify-between">
                    {match[1]}
                  </div>
                  <pre className="p-4 overflow-x-auto m-0">
                    <code className={className} {...props}>
                      {children}
                    </code>
                  </pre>
                </div>
              ) : (
                <code className="bg-gray-100 text-pink-600 px-1 py-0.5 rounded text-sm font-mono" {...props}>
                  {children}
                </code>
              );
            }
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx(
        'py-6 px-4 flex justify-center w-full group transition-colors',
        isUser ? 'bg-white' : 'bg-gray-50/50'
      )}
    >
      <div className="w-full max-w-4xl flex gap-4">
        <div className="shrink-0 mt-1">
          {isUser ? (
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-sm">
              <User size={16} />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-emerald-400 shadow-sm">
              <Zap size={16} className="fill-emerald-400" />
            </div>
          )}
        </div>
        
        <div className="flex-1 w-full min-w-0 flex flex-col gap-4">
          {msg.isSplit && msg.content2 && msg.model2 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
                {renderContent(msg.content, msg.model, msg.mode)}
              </div>
              <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
                {renderContent(msg.content2, msg.model2, msg.mode)}
              </div>
            </div>
          ) : (
            renderContent(msg.content, msg.model, msg.mode)
          )}
        </div>
      </div>
    </motion.div>
  );
};
