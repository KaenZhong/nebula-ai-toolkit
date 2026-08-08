import { PenLine, Languages, FileText, Sparkles, Code2 } from 'lucide-react';
import { tools } from '@/config/tools';
import { useAppStore } from '@/store/useAppStore';
import { ToolType } from '@/types';

const iconMap = {
  PenLine,
  Languages,
  FileText,
  Sparkles,
  Code2,
};

export function ToolSelector() {
  const { currentTool, setCurrentTool, setCurrentSubOption } = useAppStore();

  const handleToolSelect = (toolId: ToolType, subOptions?: string[]) => {
    setCurrentTool(toolId);
    if (subOptions && subOptions.length > 0) {
      setCurrentSubOption(subOptions[0]);
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
      {tools.map((tool) => {
        const Icon = iconMap[tool.icon as keyof typeof iconMap] || Sparkles;
        const isActive = currentTool === tool.id;

        return (
          <button
            key={tool.id}
            onClick={() => handleToolSelect(tool.id, tool.subOptions)}
            className={`glass-card glass-card-hover rounded-2xl p-4 text-left transition-all duration-300 ${
              isActive ? 'tool-card-active' : ''
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-br from-nebula-400/20 to-amethyst-500/20 text-nebula-300'
                  : 'bg-white/5 text-deepspace-400'
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <h3
              className={`font-display font-semibold text-sm mb-1 transition-colors ${
                isActive ? 'text-nebula-200' : 'text-deepspace-200'
              }`}
            >
              {tool.name}
            </h3>
            <p className="text-xs text-deepspace-500 line-clamp-2">
              {tool.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}
