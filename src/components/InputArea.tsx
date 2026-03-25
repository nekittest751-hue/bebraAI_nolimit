import { useState, useRef, type ChangeEvent } from 'react';
import { Send, Paperclip, BrainCircuit, Globe, Split } from 'lucide-react';
import { Mode, SubscriptionLevel } from '../lib/types';
import { getAvailableModels } from '../lib/models';
import { clsx } from 'clsx';

export const InputArea = ({
  onSend,
  sub,
  modes,
  onToggleMode,
  selectedModel,
  onSelectModel,
  file,
  onFileSet
}: {
  onSend: (text: string) => void;
  sub: SubscriptionLevel;
  modes: Set<Mode>;
  onToggleMode: (m: Mode) => void;
  selectedModel: string;
  onSelectModel: (id: string) => void;
  file: { name: string; content: string } | null;
  onFileSet: (file: { name: string; content: string } | null) => void;
}) => {
  const [text, setText] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const availableModels = getAvailableModels(sub);

  const handleSend = () => {
    if (!text.trim() && !file) return;
    onSend(text);
    setText('');
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onFileSet({ name: f.name, content: ev.target?.result as string });
    };
    reader.readAsText(f);
  };

  return (
    <div className="p-4 bg-white border-t border-gray-100 flex flex-col gap-3 shrink-0 relative">
      <div className="flex gap-2 items-center text-xs flex-wrap">
        <select
          value={selectedModel}
          onChange={(e) => onSelectModel(e.target.value)}
          className="border border-gray-200 rounded-md px-2 py-1 bg-gray-50 text-gray-700 font-medium cursor-pointer hover:bg-gray-100"
        >
          <option value="auto">✨ Auto-Dispatch (Smart)</option>
          {availableModels.map(m => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
        
        <button
          onClick={() => onToggleMode('thinking')}
          className={clsx("px-2 py-1 rounded-full border flex items-center gap-1 transition", modes.has('thinking') ? "bg-purple-100 border-purple-200 text-purple-700" : "bg-white border-gray-200 text-gray-500")}
        >
          <BrainCircuit size={14} /> Думать
        </button>
        <button
          onClick={() => onToggleMode('search')}
          className={clsx("px-2 py-1 rounded-full border flex items-center gap-1 transition", modes.has('search') ? "bg-blue-100 border-blue-200 text-blue-700" : "bg-white border-gray-200 text-gray-500")}
        >
          <Globe size={14} /> Сеть
        </button>
        <button
          onClick={() => onToggleMode('split')}
          className={clsx("px-2 py-1 rounded-full border flex items-center gap-1 transition", modes.has('split') ? "bg-orange-100 border-orange-200 text-orange-700" : "bg-white border-gray-200 text-gray-500")}
        >
          <Split size={14} /> 2 Генерации
        </button>
        
        <input type="file" ref={fileRef} className="hidden" onChange={onFileChange} />
        <button
          onClick={() => fileRef.current?.click()}
          className={clsx("px-2 py-1 rounded-full border flex items-center gap-1 transition", file ? "bg-emerald-100 border-emerald-200 text-emerald-700" : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50")}
        >
          <Paperclip size={14} /> {file ? file.name : 'Файл'}
        </button>
        {file && (
          <button onClick={() => onFileSet(null)} className="text-red-500 font-bold hover:bg-red-50 rounded-full px-2">X</button>
        )}
      </div>

      <div className="relative flex items-end bg-gray-50 rounded-xl border border-gray-200 p-2 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-transparent transition-all shadow-sm">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Спроси bebraAI о чем угодно... (Shift + Enter для переноса)"
          className="flex-1 max-h-48 min-h-[44px] bg-transparent resize-none outline-none text-gray-800 p-2 font-sans"
          rows={1}
        />
        <button
          onClick={handleSend}
          className="bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-lg transition-colors m-1 disabled:opacity-50"
          disabled={!text.trim() && !file}
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};
