import React from 'react';
import { BrainCircuit, Layers, Target, Code2 } from 'lucide-react';

export const InfoCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      {/* Principle 1: 3-Stage Process */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2">
        <div className="flex items-center gap-2 text-indigo-600 mb-1">
          <BrainCircuit className="w-5 h-5" />
          <h3 className="font-bold text-sm uppercase tracking-wide">3段式思考流程</h3>
        </div>
        <p className="text-slate-600 text-sm">
          Gemini 擅长先规划再执行。核心逻辑：<span className="font-bold text-slate-800">Plan (规划)</span> -> <span className="font-bold text-slate-800">Execute (执行)</span> -> <span className="font-bold text-slate-800">Validate (校验)</span>。
        </p>
      </div>

      {/* Principle 2: Structure */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2">
        <div className="flex items-center gap-2 text-indigo-600 mb-1">
          <Layers className="w-5 h-5" />
          <h3 className="font-bold text-sm uppercase tracking-wide">结构化提示</h3>
        </div>
        <p className="text-slate-600 text-sm">
          使用 XML 标签 (<code>&lt;task&gt;</code>) 或 Markdown 标题 (<code># Task</code>) 明确分隔，让模型看得懂。
        </p>
      </div>

      {/* Principle 3: Role Definition */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2">
        <div className="flex items-center gap-2 text-indigo-600 mb-1">
          <Target className="w-5 h-5" />
          <h3 className="font-bold text-sm uppercase tracking-wide">角色设定</h3>
        </div>
        <p className="text-slate-600 text-sm">
          明确“点名”身份（如：资深架构师），锚定模型的知识库和语气风格。
        </p>
      </div>

       {/* Principle 4: Constraints */}
       <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2">
        <div className="flex items-center gap-2 text-indigo-600 mb-1">
          <Code2 className="w-5 h-5" />
          <h3 className="font-bold text-sm uppercase tracking-wide">定义约束</h3>
        </div>
        <p className="text-slate-600 text-sm">
          定义参数和模糊词，明确“不做什么”，控制输出的详细程度。
        </p>
      </div>
    </div>
  );
};