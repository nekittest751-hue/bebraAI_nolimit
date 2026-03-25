import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Bot, User, BrainCircuit, Globe, FileUp, Webhook, FileText, ThumbsUp, ThumbsDown, Copy, Share2, RotateCcw, Check, ChevronDown, ChevronRight } from 'lucide-react';
import { Message, ModelMode } from '../types';
import { CodeBlock } from './CodeBlock';

export const ChatMessage = ({ message, onRegenerate }: { message: Message, onRegenerate?: () => void }) => {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState<boolean | null>(null);
  const [thinkExpanded, setThinkExpanded] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isUser = message.role === 'user';

  const renderContent = (content: string) => (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ inline, className, children, ...props }: any) {
          const match = /language-(\w+)/.exec(className || '');
          const codeString = String(children).replace(/\n$/, '');

          if (!inline && match) {
            return <CodeBlock language={match[1]} value={codeString} />;
          }
          if (!inline) {
            return <CodeBlock language="text" value={codeString} />;
          }
          return (
            <code className="bg-gray-800 text-pink-400 px-1.5 py-0.5 rounded-md text-sm font-mono" {...props}>
              {children}
            </code>
          );
        },
        a: (props: any) => <a className="text-blue-400 hover:underline" target="_blank" rel="noreferrer" {...props} />,
        p: (props: any) => <p className="mb-4 last:mb-0 leading-relaxed" {...props} />,
        ul: (props: any) => <ul className="list-disc pl-6 mb-4 space-y-1" {...props} />,
        ol: (props: any) => <ol className="list-decimal pl-6 mb-4 space-y-1" {...props} />,
        li: (props: any) => <li className="pl-1" {...props} />,
        h1: (props: any) => <h1 className="text-2xl font-bold mb-4 mt-6" {...props} />,
        h2: (props: any) => <h2 className="text-xl font-bold mb-3 mt-5" {...props} />,
        h3: (props: any) => <h3 className="text-lg font-bold mb-2 mt-4" {...props} />,
      }}
    >
      {content}
    </ReactMarkdown>
  );

  const renderBadge = (mode: ModelMode) => {
    switch (mode) {
      case 'thinking':
        return <span className="flex items-center gap-1 text-xs text-purple-400"><BrainCircuit size={12} /> Thinking</span>;
      case 'search':
        return <span className="flex items-center gap-1 text-xs text-blue-400"><Globe size={12} /> Search</span>;
      case 'upload':
        return <span className="flex items-center gap-1 text-xs text-green-400"><FileUp size={12} /> Context</span>;
      case 'split':
        return <span className="flex items-center gap-1 text-xs text-yellow-400"><Webhook size={12} /> Split</span>;
      default:
        return null;
    }
  };

  return (
    <div className={'w-full py-6 ' + (isUser ? 'bg-transparent' : 'bg-[var(--surface-2-bg)]')}>
      <div className={`max-w-4xl mx-auto px-4 flex ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-6`}>
        <div className="flex-shrink-0 mt-1">
          {isUser ? (
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center">
              <Bot size={18} className="text-white" />
            </div>
          )}
        </div>

        <div className={`flex-1 min-w-0 flex flex-col gap-2 ${isUser ? 'items-end' : 'items-start'}`}>
          {!isUser && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-semibold theme-text-primary">{message.model || 'bebraAI Engine'}</span>
              {message.subscription && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider border border-gray-600 text-gray-400">
                  {message.subscription}
                </span>
              )}
              {message.mode && renderBadge(message.mode)}
            </div>
          )}

          <div
            className={
              `theme-text-primary w-full prose max-w-none prose-pre:bg-transparent prose-pre:p-0 prose-pre:m-0 ` +
              (isUser ? 'bg-[var(--surface-bg)] px-5 py-3 rounded-2xl max-w-[85%] rounded-tr-sm inline-block' : '')
            }
          >
            {message.attachedFiles && message.attachedFiles.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {message.attachedFiles.map((file, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[var(--surface-2-bg)] border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300">
                    <FileText size={14} className="text-blue-400" />
                    <span className="truncate max-w-[200px]">{file.name}</span>
                  </div>
                ))}
              </div>
            )}

            {!isUser && message.searchQuery && (
              <div className="mb-4 text-sm text-gray-400 border border-gray-700 rounded-lg p-3 bg-[var(--surface-2-bg)] flex items-center gap-2">
                <Globe size={16} className="text-blue-400" />
                <span>Искал: <span className="font-mono text-gray-300">"{message.searchQuery}"</span></span>
              </div>
            )}

            {!isUser && message.thoughtProcess && (
              <div className="mb-4 border border-gray-700 rounded-lg bg-[var(--surface-2-bg)] overflow-hidden">
                <button
                  onClick={() => setThinkExpanded(!thinkExpanded)}
                  className="w-full text-left px-4 py-3 flex items-center gap-2 text-sm text-gray-300 hover:bg-[#252525] transition-colors"
                >
                  <BrainCircuit size={16} className="text-purple-400" />
                  <span className="font-medium">Процесс размышления (Thought Process)</span>
                  <div className="ml-auto">{thinkExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}</div>
                </button>
                {thinkExpanded && (
                  <div className="px-4 py-3 border-t border-gray-700 text-sm text-gray-400 font-mono whitespace-pre-line">
                    {message.thoughtProcess}
                  </div>
                )}
              </div>
            )}

            {message.splitContent ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-gray-700 rounded-lg p-4 bg-[var(--surface-bg)]">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-3 pb-2 border-b border-gray-700 flex justify-between items-center">
                    <span>Model 1</span>
                    <button className="flex items-center gap-1 hover:text-white"><Check size={12} /> Выбрать</button>
                  </div>
                  {renderContent(message.splitContent[0])}
                </div>
                <div className="border border-gray-700 rounded-lg p-4 bg-[var(--surface-bg)]">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-3 pb-2 border-b border-gray-700 flex justify-between items-center">
                    <span>Model 2</span>
                    <button className="flex items-center gap-1 hover:text-white"><Check size={12} /> Выбрать</button>
                  </div>
                  {renderContent(message.splitContent[1])}
                </div>
              </div>
            ) : (
              renderContent(message.content)
            )}
          </div>

          {!isUser && (
            <div className="mt-2 flex items-center gap-2">
              <button onClick={() => setLiked(true)} className={`p-1.5 rounded-md hover:bg-[#2f2f2f] transition-colors ${liked === true ? 'text-green-400' : 'text-gray-400'}`} title="Like">
                <ThumbsUp size={16} />
              </button>
              <button onClick={() => setLiked(false)} className={`p-1.5 rounded-md hover:bg-[#2f2f2f] transition-colors ${liked === false ? 'text-red-400' : 'text-gray-400'}`} title="Dislike">
                <ThumbsDown size={16} />
              </button>
              <button onClick={handleCopy} className={`p-1.5 rounded-md hover:bg-[#2f2f2f] transition-colors flex items-center gap-1 ${copied ? 'text-green-400' : 'text-gray-400'}`} title="Copy">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
              <button className="p-1.5 rounded-md hover:bg-[#2f2f2f] transition-colors text-gray-400" title="Share">
                <Share2 size={16} />
              </button>
              {onRegenerate && (
                <button onClick={onRegenerate} className="ml-auto p-1.5 rounded-md hover:bg-[#2f2f2f] transition-colors text-gray-400 flex items-center gap-1 text-xs">
                  <RotateCcw size={14} /> Сгенерировать заново
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
