import { tools } from '@/config/tools';
import { useAppStore } from '@/store/useAppStore';

export function SubOptionTabs() {
  const { currentTool, currentSubOption, setCurrentSubOption, status } = useAppStore();
  const tool = tools.find((t) => t.id === currentTool);

  if (!tool?.subOptions || tool.subOptions.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {tool.subOptions.map((option) => {
        const isActive = currentSubOption === option;
        return (
          <button
            key={option}
            onClick={() => !status.includes('generating') && setCurrentSubOption(option)}
            disabled={status === 'generating'}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
              isActive
                ? 'bg-gradient-to-r from-nebula-500/20 to-amethyst-500/20 text-nebula-300 border border-nebula-500/30'
                : 'bg-white/5 text-deepspace-400 border border-white/5 hover:bg-white/10 hover:text-deepspace-200'
            } ${status === 'generating' ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
