import { Wand2 } from 'lucide-react';
import { tools } from '@/config/tools';
import { useAppStore } from '@/store/useAppStore';
import { generateAIResponse } from '@/services/aiService';

export function InputPanel() {
  const {
    currentTool,
    currentSubOption,
    inputText,
    setInputText,
    setOutputText,
    setStatus,
    appendOutput,
    addRecord,
    status,
  } = useAppStore();

  const tool = tools.find((t) => t.id === currentTool);

  const handleGenerate = async () => {
    if (!inputText.trim() || status === 'generating') return;

    setOutputText('');
    setStatus('generating');

    try {
      await generateAIResponse(currentTool, currentSubOption, inputText, (chunk) => {
        appendOutput(chunk);
      });

      setStatus('completed');

      addRecord({
        id: Date.now().toString(),
        toolType: currentTool,
        input: inputText,
        output: '',
        subOption: currentSubOption,
        timestamp: Date.now(),
      });
    } catch {
      setStatus('idle');
    }
  };

  const isDisabled = !inputText.trim() || status === 'generating';

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-deepspace-100">
          {tool?.name || '输入内容'}
        </h2>
        <span className="text-xs text-deepspace-500">
          {inputText.length} 字
        </span>
      </div>

      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder={tool?.placeholder || '请输入内容...'}
        className="w-full h-40 bg-deepspace-900/50 border border-white/10 rounded-xl p-4 text-deepspace-100 placeholder-deepspace-600 resize-none focus:outline-none focus:border-nebula-500/50 textarea-glow transition-all duration-300 scrollbar-thin font-sans text-sm leading-relaxed"
        disabled={status === 'generating'}
      />

      <div className="flex items-center justify-between mt-4">
        <button
          onClick={() => setInputText('')}
          disabled={status === 'generating' || !inputText}
          className="text-xs text-deepspace-500 hover:text-deepspace-300 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          清空内容
        </button>

        <button
          onClick={handleGenerate}
          disabled={isDisabled}
          className={`btn-primary px-6 py-2.5 rounded-full text-white font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none ${
            status === 'generating' ? '!cursor-wait' : ''
          }`}
        >
          <Wand2 className={`w-4 h-4 ${status === 'generating' ? 'animate-spin' : ''}`} />
          {status === 'generating' ? '生成中...' : 'AI 生成'}
        </button>
      </div>
    </div>
  );
}
