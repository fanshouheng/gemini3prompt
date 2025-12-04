import React, { useState } from 'react';
import { PromptRequest, PromptFormat, Tone, ThinkingLevel } from './types';
import { InputForm } from './components/InputForm';
import { OutputDisplay } from './components/OutputDisplay';
import { generateStructuredPrompt } from './services/geminiService';
import { Cpu, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [request, setRequest] = useState<PromptRequest>({
    task: '',
    role: '',
    context: '',
    format: PromptFormat.XML,
    tone: Tone.FORMAL,
    thinkingLevel: ThinkingLevel.DEEP,
  });

  const handleFieldChange = (field: keyof PromptRequest, value: string) => {
    setRequest((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsGenerating(true);
    setGeneratedContent(null);
    try {
      const result = await generateStructuredPrompt(request);
      setGeneratedContent(result);
    } catch (error) {
      console.error(error);
      setGeneratedContent("错误：生成提示词失败。请检查您的网络连接或 API Key。");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-6 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col h-[calc(100vh-3rem)]">
        {/* Simplified Header */}
        <header className="flex items-center justify-between py-4 mb-2 shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-md shadow-indigo-200">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Gemini 3 提示词架构师
              </h1>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs font-medium text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Thinking Partner Mode</span>
          </div>
        </header>

        {/* Main Content - Flex Layout for better desktop usage */}
        <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
          {/* Left: Input */}
          <div className="lg:w-1/3 h-full">
            <InputForm
              request={request}
              onChange={handleFieldChange}
              onSubmit={handleSubmit}
              isGenerating={isGenerating}
            />
          </div>

          {/* Right: Output */}
          <div className="lg:w-2/3 h-full min-h-[400px]">
            <OutputDisplay content={generatedContent} format={request.format} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;