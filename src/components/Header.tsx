import { ChevronLeft, ChevronRight, BarChart3, Zap } from 'lucide-react';
import { useGolfStore } from '../stores/useGolfStore';

interface HeaderProps {
  onAnalyticsClick: () => void;
  showBackButton?: boolean;
  onBackClick?: () => void;
  title?: string;
}

export function Header({
  onAnalyticsClick,
  showBackButton = false,
  onBackClick,
  title
}: HeaderProps) {
  const { holeNumber, strokeNumber, nextHole, previousHole, getCurrentPar, getTodayShots } = useGolfStore();
  const par = getCurrentPar();
  const todayShots = getTodayShots();

  if (showBackButton) {
    return (
      <header className="glass-card safe-area-top border-b border-[var(--golf-card-border)]">
        <div className="flex items-center justify-between px-4 py-4">
          <button
            onClick={onBackClick}
            className="flex items-center gap-1 text-[var(--golf-neon)] btn-press"
          >
            <ChevronLeft className="w-6 h-6" />
            <span className="font-semibold">Back</span>
          </button>
          <h1 className="text-xl font-bold gradient-text">{title}</h1>
          <div className="w-20" />
        </div>
      </header>
    );
  }

  return (
    <header className="glass-card safe-area-top border-b border-[var(--golf-card-border)]">
      <div className="flex items-center justify-between px-4 py-4">
        {/* Hole Navigator */}
        <div className="flex items-center gap-1">
          <button
            onClick={previousHole}
            disabled={holeNumber <= 1}
            className="p-2 rounded-full text-[var(--golf-text-secondary)] hover:text-[var(--golf-text)] hover:bg-white/5 disabled:opacity-30 transition-all btn-press"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="text-center min-w-[90px] py-1">
            <div className="text-4xl font-black gradient-text tracking-tighter">
              {holeNumber}
            </div>
            <div className="text-[10px] text-[var(--golf-text-secondary)] uppercase tracking-[0.2em] font-medium">
              Hole • Par {par}
            </div>
          </div>

          <button
            onClick={nextHole}
            disabled={holeNumber >= 18}
            className="p-2 rounded-full text-[var(--golf-text-secondary)] hover:text-[var(--golf-text)] hover:bg-white/5 disabled:opacity-30 transition-all btn-press"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Stroke Counter */}
        <div className="text-center relative">
          <div className="absolute -top-1 -right-1">
            <Zap className="w-4 h-4 text-[var(--golf-cyan)]" />
          </div>
          <div className="text-5xl font-black text-white tracking-tighter">
            {strokeNumber}
          </div>
          <div className="text-[10px] text-[var(--golf-text-secondary)] uppercase tracking-[0.2em] font-medium">
            Stroke
          </div>
        </div>

        {/* Analytics Button */}
        <button
          onClick={onAnalyticsClick}
          className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-white/5 hover:bg-[var(--golf-cyan)]/10 border border-[var(--golf-cyan)]/20 transition-all btn-press"
        >
          <BarChart3 className="w-6 h-6 text-[var(--golf-cyan)]" />
          <span className="text-[10px] text-[var(--golf-text-secondary)] font-medium">
            {todayShots.length} SHOTS
          </span>
        </button>
      </div>
    </header>
  );
}
