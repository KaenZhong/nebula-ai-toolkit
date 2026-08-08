import { Header } from '@/components/Header';
import { ToolSelector } from '@/components/ToolSelector';
import { SubOptionTabs } from '@/components/SubOptionTabs';
import { InputPanel } from '@/components/InputPanel';
import { OutputPanel } from '@/components/OutputPanel';
import { HistoryPanel } from '@/components/HistoryPanel';

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="noise-overlay" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header />

        <div className="mb-8">
          <ToolSelector />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
          <div className="lg:col-span-2 space-y-4">
            <SubOptionTabs />
            <InputPanel />
            <OutputPanel />
          </div>

          <div className="space-y-6">
            <HistoryPanel />

            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-display font-semibold text-deepspace-100 text-sm mb-3">
                💡 使用提示
              </h3>
              <ul className="space-y-2 text-xs text-deepspace-400">
                <li className="flex items-start gap-2">
                  <span className="text-nebula-400 mt-0.5">•</span>
                  <span>选择左侧工具类型，输入内容后点击生成</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-nebula-400 mt-0.5">•</span>
                  <span>支持多种子模式，切换即可体验不同效果</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-nebula-400 mt-0.5">•</span>
                  <span>历史记录自动保存在本地浏览器</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-nebula-400 mt-0.5">•</span>
                  <span>不满意可以点击重新生成</span>
                </li>
              </ul>
            </div>

            <div className="text-center text-xs text-deepspace-600 pb-4">
              <p>Made with ✨ by Nebula AI</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
