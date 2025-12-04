import { GoogleGenAI } from "@google/genai";
import { PromptRequest, PromptFormat, ThinkingLevel } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStructuredPrompt = async (request: PromptRequest): Promise<string> => {
  const model = 'gemini-2.5-flash';

  const systemInstruction = `
    你是一位精通 "Gemini 3 思考伙伴 (Thinking Partner)" 方法论的高级提示词工程师 (Prompt Engineer)。
    你的目标是将用户简单的自然语言需求，转化为结构严谨、逻辑清晰的高质量提示词，完全符合 Google 官方的 Bento 卡片指南。

    核心原则 (Core Principles):
    1. **结构化 (Structure):** 使用 XML 标签或 Markdown 标题清晰分隔不同板块，让 Gemini 听得懂。
    2. **思考流程 (Reasoning & Planning):** 强制模型在回答前先进行 "Plan (规划) -> Execute (执行) -> Validate (校验)" 的三段式思考。
    3. **角色设定 (Persona):** 明确定义 <role> 或 # Identity。如果用户未提供角色，你必须根据任务内容推断出最适合的顶级专家角色。
    4. **约束条件 (Constraints):** 明确指出“不做什么”，定义参数和模糊词。
    5. **上下文 (Context):** 将背景信息视为数据输入 (<context>)。

    输出规则:
    - **生成的提示词内容必须是中文** (除非用户特别要求英文)。
    - 如果 Format 是 XML，严格使用标准标签：<role>, <context>, <task>, <constraints>, <instructions>, <output_format>。
    - 如果 Format 是 Markdown，使用标准标题：# Identity, # Context, # Task, # Constraints, # Instructions, # Output Format。
    - 如果 Thinking Level 是 '深度推理'，必须在 Instructions 中包含显式的 "Thinking Process" 步骤。
    - 仅返回生成的提示词代码块内容，不要包含任何“好的，这是您的提示词”之类的对话废话。
  `;

  const userPrompt = `
    请根据以下要求，为我编写一个高质量的 Gemini 提示词：

    **目标任务 (Task):** ${request.task}
    **设定角色 (Role):** ${request.role ? request.role : '请根据任务内容自动分析并设定一个最权威的专家角色'}
    **背景上下文 (Context):** ${request.context || '无'}
    **期望语调 (Tone):** ${request.tone}
    **结构格式 (Format):** ${request.format}
    **思考策略 (Thinking):** ${request.thinkingLevel}

    请现在生成该提示词。
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7, 
      }
    });

    return response.text || "生成失败，请重试。";
  } catch (error) {
    console.error("Error generating prompt:", error);
    throw error;
  }
};