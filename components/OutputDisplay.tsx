import React, { useState } from 'react';
import { Copy, Check, Terminal, LayoutTemplate } from 'lucide-react';

interface OutputDisplayProps {
  content: string | null;
  format: string;
}

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ content, format }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (content) {
      navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!content) {
    return (
      <div className="bg-slate-100 rounded-2xl border border-slate-200 border-dashed p-10 h-full flex flex-col items-center justify-center text-slate-400 min-h-[400px]">
        <LayoutTemplate className="w-16 h-16 mb-4 opacity-50" />
        <p className="text-lg font-medium">准备就绪</p>
        <p className="text-sm mt-2 text-center max-w-xs">在左侧配置您的需求，让 Gemini 为您生成专业的结构化提示词。</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden flex flex-col h-full min-h-[500px] border border-slate-700">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-indigo-400" />
          <span className="text-slate-200 font-mono text-sm">generated_prompt.{format.toLowerCase()}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600/20 hover:text-indigo-300 transition-colors text-sm font-medium"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? '已复制' : '复制提示词'}
        </button>
      </div>
      <div className="flex-1 relative overflow-hidden group">
        <pre className="absolute inset-0 p-6 overflow-auto text-sm font-mono leading-relaxed text-slate-300 selection:bg-indigo-500/30">
          <code>{content}</code>
        </pre>
      </div>
    </div>
  );
};