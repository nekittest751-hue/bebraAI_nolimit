import { useEffect, useState } from 'react';
import { X, Play } from 'lucide-react';

export const LivePreview = ({ content, onClose }: { content: string; onClose: () => void }) => {
  const [srcDoc, setSrcDoc] = useState('');

  useEffect(() => {
    // Extract code block
    const match = content.match(/```html\n([\s\S]*?)\n```/);
    if (match && match[1]) {
      setSrcDoc(match[1]);
    } else {
      // maybe no html tag, just take whatever inside backticks if it has tags
      const rawMatch = content.match(/```\w*\n([\s\S]*?)\n```/);
      if (rawMatch && rawMatch[1] && rawMatch[1].includes('<')) {
        setSrcDoc(rawMatch[1]);
      }
    }
  }, [content]);

  if (!srcDoc) return null;

  return (
    <div className="w-1/3 min-w-[300px] border-l border-gray-200 bg-white flex flex-col h-full overflow-hidden shrink-0">
      <div className="h-14 border-b flex items-center justify-between px-4 bg-gray-50">
        <div className="flex items-center gap-2">
          <Play size={16} className="text-green-500" />
          <span className="font-semibold text-sm">Предпросмотр</span>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded">
          <X size={16} />
        </button>
      </div>
      <div className="flex-1 bg-white p-2">
        <iframe
          title="preview"
          srcDoc={srcDoc}
          className="w-full h-full border-0 rounded bg-white shadow-inner"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
};
