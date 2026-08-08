import { ToolConfig } from '@/types';

export const tools: ToolConfig[] = [
  {
    id: 'writing',
    name: 'AI 写作',
    description: '根据主题生成文章、段落扩写',
    icon: 'PenLine',
    placeholder: '请输入你想写的主题或内容，例如：写一篇关于人工智能的科普文章...',
    subOptions: ['文章写作', '段落扩写', '风格转换', '邮件撰写'],
  },
  {
    id: 'translation',
    name: 'AI 翻译',
    description: '多语言互译，精准流畅',
    icon: 'Languages',
    placeholder: '请输入要翻译的文本，支持中英日韩等多语言互译...',
    subOptions: ['中英互译', '中日互译', '中韩互译', '中译英（专业）'],
  },
  {
    id: 'summary',
    name: 'AI 摘要',
    description: '长文本摘要，提取关键信息',
    icon: 'FileText',
    placeholder: '请粘贴需要摘要的长文本，我会帮你提取核心要点...',
    subOptions: ['精简摘要', '详细摘要', '要点提取', '思维导图'],
  },
  {
    id: 'creative',
    name: '创意生成',
    description: '诗歌、标题、文案、灵感',
    icon: 'Sparkles',
    placeholder: '请描述你想要的创意内容，例如：写一首关于秋天的诗...',
    subOptions: ['诗歌创作', '标题生成', '朋友圈文案', '品牌口号'],
  },
  {
    id: 'code',
    name: '代码助手',
    description: '代码解释、优化、调试',
    icon: 'Code2',
    placeholder: '请输入你的代码或问题，例如：解释这段代码的作用...',
    subOptions: ['代码解释', 'Bug 修复', '代码优化', '功能实现'],
  },
];
