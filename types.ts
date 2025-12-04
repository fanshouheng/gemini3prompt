export enum PromptFormat {
  XML = 'XML',
  MARKDOWN = 'Markdown'
}

export enum Tone {
  FORMAL = '正式 (Formal)',
  CASUAL = '轻松 (Casual)',
  TECHNICAL = '技术 (Technical)',
  CREATIVE = '创意 (Creative)'
}

export enum ThinkingLevel {
  STANDARD = '标准思考 (Standard)',
  DEEP = '深度推理 (Plan -> Execute -> Validate)'
}

export interface PromptRequest {
  task: string;
  context: string;
  role: string;
  format: PromptFormat;
  tone: Tone;
  thinkingLevel: ThinkingLevel;
}

export interface GeneratedResult {
  content: string;
  explanation: string;
}