import { useState } from 'react';
import { Copy, Check, RotateCcw, ClipboardList } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { generateAIResponse } from '@/services/aiService';
import { tools } from '@/config/tools';

export function OutputPanel() {
  const {
    currentTool,
    currentSubOption,
    inputText,
    outputText,
    status,
    setOutputText,
    setStatus,
    appendOutput,
  } = useAppStore();

  const [copied, setCopied] = useState(false);

  const tool = tools.find((t) => t.id === currentTool);

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleRegenerate = async () => {
    if (!inputText.trim() || status === 'generating') return;

    setOutputText('');
    setStatus('generating');

    try {
      await generateAIResponse(currentTool, currentSubOption, inputText, (chunk) => {
        appendOutput(chunk);
      });
      setStatus('completed');
    } catch {
      setStatus('idle');
    }
  };

  const isEmpty = !outputText && status === 'idle';

  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="font-display font-semibold text-deepspace-100">
            生成结果
          </h2>
          {status === 'generating' && (
            <span className="flex items-center gap-1.5 text-xs text-nebula-400">
              <span className="w-1.5 h-1.5 rounded-full bg-nebula-400 animate-pulse" />
              正在生成
            </span>
          )}
          {status === 'completed' && (
            <span className="text-xs text-emerald-400">完成</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRegenerate}
            disabled={status === 'generating' || !inputText}
            className="p-2 rounded-lg bg-white/5 text-deepspace-400 hover:bg-white/10 hover:text-deepspace-200 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            title="重新生成"
          >
            <RotateCcw className={`w-4 h-4 ${status === 'generating' ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={handleCopy}
            disabled={!outputText}
            className="p-2 rounded-lg bg-white/5 text-deepspace-400 hover:bg-white/10 hover:text-deepspace-200 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            title="复制结果"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-[300px] bg-deepspace-950/50 border border-white/5 rounded-xl p-5 overflow-y-auto scrollbar-thin">
        {isEmpty ? (
          <div className="h-full flex flex-col items-center justify-center text-deepspace-600">
            <ClipboardList className="w-12 h-12 mb-3 opacity-50" />
            <p className="text-sm">生成结果将在这里显示</p>
            <p className="text-xs mt-1">选择 {tool?.name}，输入内容后点击生成</p>
          </div>
        ) : (
          <div
            className={`text-deepspace-200 text-sm leading-relaxed whitespace-pre-wrap font-sans ${
              status === 'generating' ? 'cursor-blink' : ''
            }`}
          >
            {outputText}
          </div>
        )}
      </div>

      {status === 'completed' && (
        <div className="mt-3 flex items-center justify-between text-xs text-deepspace-500">
          <span>共 {outputText.length} 字</span>
          <span>由 Nebula AI 生成</span>
        </div>
      )}
    </div>
  );
}
