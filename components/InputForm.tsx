import React, { useState } from 'react';
import { PromptRequest, PromptFormat, Tone, ThinkingLevel } from '../types';
import { Sparkles, Settings2, ChevronDown, ChevronUp } from 'lucide-react';

interface InputFormProps {
  request: PromptRequest;
  onChange: (field: keyof PromptRequest, value: string) => void;
  onSubmit: () => void;
  isGenerating: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ request, onChange, onSubmit, isGenerating }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-800 mb-1">输入需求</h2>
        <p className="text-sm text-slate-500">简单描述你想做什么，剩下的交给我们。</p>
      </div>

      <div className="flex-1 space-y-5">
        {/* Main Task Input */}
        <div>
          <textarea
            className="w-full p-4 h-40 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none placeholder:text-slate-400 text-slate-800 text-base leading-relaxed shadow-inner"
            placeholder="例如：帮我写一篇关于咖啡豆的各种处理法的小红书文案，或者帮我分析这段 Python 代码的性能瓶颈..."
            value={request.task}
            onChange={(e) => onChange('task', e.target.value)}
          />
        </div>

        {/* Optional Role */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">设定角色 (可选)</label>
          <input
            type="text"
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
            placeholder="留空则自动匹配最适合的专家角色"
            value={request.role}
            onChange={(e) => onChange('role', e.target.value)}
          />
        </div>

        {/* Advanced Toggle */}
        <div>
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <Settings2 className="w-4 h-4" />
            <span>高级设置 (上下文、格式、语调)</span>
            {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showAdvanced && (
            <div className="mt-4 space-y-4 pt-4 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-200">
               <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">背景上下文 (Context)</label>
                <textarea
                  className="w-full p-3 h-24 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                  placeholder="补充背景信息，如数据结构、代码片段等..."
                  value={request.context}
                  onChange={(e) => onChange('context', e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">结构格式</label>
                  <select
                    value={request.format}
                    onChange={(e) => onChange('format', e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-indigo-500"
                  >
                    {Object.values(PromptFormat).map((fmt) => (
                      <option key={fmt} value={fmt}>{fmt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">语调风格</label>
                  <select
                    value={request.tone}
                    onChange={(e) => onChange('tone', e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-indigo-500"
                  >
                    {Object.values(Tone).map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
               <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">思考策略</label>
                  <select
                    value={request.thinkingLevel}
                    onChange={(e) => onChange('thinkingLevel', e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-indigo-500"
                  >
                    {Object.values(ThinkingLevel).map((lvl) => (
                      <option key={lvl} value={lvl}>{lvl}</option>
                    ))}
                  </select>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 pt-2">
        <button
          onClick={onSubmit}
          disabled={!request.task || isGenerating}
          className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white transition-all transform active:scale-[0.98] shadow-md ${
            !request.task || isGenerating
              ? 'bg-slate-300 cursor-not-allowed shadow-none'
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/30'
          }`}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              正在思考架构...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              生成专业提示词
            </>
          )}
        </button>
      </div>
    </div>
  );
};