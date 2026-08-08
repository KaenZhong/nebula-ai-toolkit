export type ToolType = 'writing' | 'translation' | 'summary' | 'creative' | 'code';

export interface ToolConfig {
  id: ToolType;
  name: string;
  description: string;
  icon: string;
  placeholder: string;
  subOptions?: string[];
}

export interface GenerationRecord {
  id: string;
  toolType: ToolType;
  input: string;
  output: string;
  subOption?: string;
  timestamp: number;
}

export type GenerationStatus = 'idle' | 'generating' | 'completed';
