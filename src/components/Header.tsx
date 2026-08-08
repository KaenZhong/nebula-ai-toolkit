import { Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="relative z-10 pt-12 pb-8 text-center">
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-nebula-400 to-amethyst-500 flex items-center justify-center shadow-lg shadow-nebula-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="absolute -inset-1 bg-gradient-to-r from-nebula-400 to-amethyst-500 rounded-xl opacity-50 blur-md animate-pulse-slow" />
        </div>
        <h1 className="font-display text-4xl font-bold gradient-text tracking-tight">
          Nebula AI
        </h1>
      </div>
      <p className="text-deepspace-400 text-sm font-medium">
        轻量级 AI 文本工具箱 · 激发无限创意
      </p>
    </header>
  );
}
