import { History, Trash2, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { tools } from '@/config/tools';
import { GenerationRecord } from '@/types';

export function HistoryPanel() {
  const { history, setCurrentTool, setInputText, setOutputText, setCurrentSubOption, clearHistory, deleteRecord } = useAppStore();

  const handleRecordClick = (record: GenerationRecord) => {
    setCurrentTool(record.toolType);
    if (record.subOption) {
      setCurrentSubOption(record.subOption);
    }
    setInputText(record.input);
    setOutputText(record.output);
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();

    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  };

  const getToolName = (toolType: string) => {
    return tools.find((t) => t.id === toolType)?.name || toolType;
  };

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-nebula-400" />
          <h3 className="font-display font-semibold text-deepspace-100 text-sm">
            历史记录
          </h3>
          <span className="text-xs text-deepspace-500">({history.length})</span>
        </div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="text-xs text-deepspace-500 hover:text-red-400 transition-colors"
          >
            清空
          </button>
        )}
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto scrollbar-thin pr-1">
        {history.length === 0 ? (
          <div className="py-8 text-center">
            <p className="text-xs text-deepspace-600">暂无历史记录</p>
            <p className="text-xs text-deepspace-700 mt-1">生成的内容会保存在这里</p>
          </div>
        ) : (
          history.map((record) => (
            <div
              key={record.id}
              className="group relative p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-transparent hover:border-white/10 transition-all duration-200 cursor-pointer"
              onClick={() => handleRecordClick(record)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-nebula-500/10 text-nebula-400 font-medium">
                      {getToolName(record.toolType)}
                    </span>
                    {record.subOption && (
                      <span className="text-[10px] text-deepspace-500">
                        {record.subOption}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-deepspace-300 truncate">
                    {record.input}
                  </p>
                  <p className="text-[10px] text-deepspace-600 mt-1">
                    {formatTime(record.timestamp)}
                  </p>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteRecord(record.id);
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-deepspace-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                  <ChevronRight className="w-4 h-4 text-deepspace-600" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
