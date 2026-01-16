import { useMemo } from 'react';
import { Header } from '../components/Header';
import { useGolfStore } from '../stores/useGolfStore';
import {
  LIE_CONDITIONS,
  IMPACT_QUALITIES,
  TRAJECTORIES,
} from '../types';
import type { ShotLog } from '../types';
import { AlertTriangle, Trash2, Target, TrendingUp, Percent } from 'lucide-react';

interface AnalyticsScreenProps {
  onBackClick: () => void;
}

function MatrixCell({ count, max }: { count: number; max: number }) {
  const intensity = max > 0 ? count / max : 0;
  const bgColor = intensity > 0.7
    ? 'bg-[var(--golf-error)]'
    : intensity > 0.4
      ? 'bg-[var(--golf-error)]/60'
      : intensity > 0
        ? 'bg-[var(--golf-error)]/30'
        : 'bg-white/5';

  return (
    <div className={`${bgColor} rounded-lg flex items-center justify-center text-xs font-bold min-h-[36px] transition-colors`}>
      {count > 0 ? count : ''}
    </div>
  );
}

function ShotCard({ shot, onDelete }: { shot: ShotLog; onDelete: (id: string) => void }) {
  const lie = LIE_CONDITIONS.find(l => l.id === shot.lieCondition);
  const impact = IMPACT_QUALITIES.find(i => i.id === shot.impactQuality);
  const traj = TRAJECTORIES.find(t => t.id === shot.trajectory);

  const isError = shot.impactQuality !== 'perfect' || shot.trajectory !== 'straight';

  return (
    <div className={`glass-card rounded-xl p-4 flex items-center gap-3 ${isError ? 'border-l-4 border-[var(--golf-error)]' : 'border-l-4 border-[var(--golf-neon)]'}`}>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg font-black gradient-text">H{shot.holeNumber}</span>
          <span className="text-[var(--golf-text-secondary)] text-sm">#{shot.strokeNumber}</span>
          <span className="bg-[var(--golf-cyan)]/20 text-[var(--golf-cyan)] px-2.5 py-0.5 rounded-full text-sm font-bold">
            {shot.club}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="text-[var(--golf-text-secondary)]">{lie?.label}</span>
          <span className="mx-1 text-[var(--golf-text-secondary)]/30">→</span>
          <span className={shot.impactQuality === 'perfect' ? 'text-[var(--golf-neon)] font-semibold' : 'text-[var(--golf-error)] font-semibold'}>
            {impact?.label}
          </span>
          <span className="mx-1 text-[var(--golf-text-secondary)]/30">•</span>
          <span className={shot.trajectory === 'straight' ? 'text-[var(--golf-neon)] font-semibold' : 'text-[var(--golf-cyan)] font-semibold'}>
            {traj?.label}
          </span>
        </div>
      </div>
      <button
        onClick={() => onDelete(shot.id)}
        className="p-2.5 text-[var(--golf-text-secondary)] hover:text-[var(--golf-error)] hover:bg-[var(--golf-error)]/10 rounded-xl transition-all btn-press"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}

export function AnalyticsScreen({ onBackClick }: AnalyticsScreenProps) {
  const { getTodayShots, deleteShot, resetRound } = useGolfStore();
  const todayShots = getTodayShots();

  const matrixData = useMemo(() => {
    const matrix: Record<string, Record<string, number>> = {};
    let maxCount = 0;

    for (const lie of LIE_CONDITIONS) {
      matrix[lie.id] = {};
      for (const impact of IMPACT_QUALITIES) {
        matrix[lie.id][impact.id] = 0;
      }
    }

    for (const shot of todayShots) {
      if (shot.impactQuality !== 'perfect') {
        matrix[shot.lieCondition][shot.impactQuality]++;
        maxCount = Math.max(maxCount, matrix[shot.lieCondition][shot.impactQuality]);
      }
    }

    return { matrix, maxCount };
  }, [todayShots]);

  const worstTendency = useMemo(() => {
    let worst = { lie: '', impact: '', trajectory: '', count: 0 };

    const comboCounts: Record<string, { count: number; lie: string; impact: string; trajectory: string }> = {};

    for (const shot of todayShots) {
      if (shot.impactQuality === 'perfect' && shot.trajectory === 'straight') continue;

      const key = `${shot.lieCondition}-${shot.impactQuality}-${shot.trajectory}`;
      if (!comboCounts[key]) {
        comboCounts[key] = {
          count: 0,
          lie: shot.lieCondition,
          impact: shot.impactQuality,
          trajectory: shot.trajectory
        };
      }
      comboCounts[key].count++;

      if (comboCounts[key].count > worst.count) {
        worst = comboCounts[key];
      }
    }

    if (worst.count >= 2) {
      const lie = LIE_CONDITIONS.find(l => l.id === worst.lie);
      const impact = IMPACT_QUALITIES.find(i => i.id === worst.impact);
      const traj = TRAJECTORIES.find(t => t.id === worst.trajectory);
      return `${lie?.label} → ${impact?.label} + ${traj?.label} (${worst.count}回)`;
    }
    return null;
  }, [todayShots]);

  const stats = useMemo(() => {
    const total = todayShots.length;
    const perfect = todayShots.filter(s => s.impactQuality === 'perfect').length;
    const straight = todayShots.filter(s => s.trajectory === 'straight').length;

    const clubCounts: Record<string, number> = {};
    for (const shot of todayShots) {
      clubCounts[shot.club] = (clubCounts[shot.club] || 0) + 1;
    }
    const mostUsedClub = Object.entries(clubCounts)
      .sort((a, b) => b[1] - a[1])[0];

    return {
      total,
      perfectRate: total > 0 ? Math.round((perfect / total) * 100) : 0,
      straightRate: total > 0 ? Math.round((straight / total) * 100) : 0,
      mostUsedClub: mostUsedClub ? `${mostUsedClub[0]} (${mostUsedClub[1]})` : '-',
    };
  }, [todayShots]);

  return (
    <div className="flex flex-col h-full min-h-screen">
      <Header
        onAnalyticsClick={() => {}}
        showBackButton
        onBackClick={onBackClick}
        title="Analytics"
      />

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5">
        {/* Worst Tendency Alert */}
        {worstTendency && (
          <div className="glass-card rounded-xl p-4 flex items-start gap-3 border border-[var(--golf-error)]/30 bg-[var(--golf-error)]/10">
            <div className="p-2 rounded-full bg-[var(--golf-error)]/20">
              <AlertTriangle className="w-5 h-5 text-[var(--golf-error)]" />
            </div>
            <div>
              <h3 className="font-bold text-[var(--golf-error)] mb-1 text-sm uppercase tracking-wide">Today's Worst Pattern</h3>
              <p className="text-white text-sm">{worstTendency}</p>
            </div>
          </div>
        )}

        {/* Stats Summary */}
        <section className="grid grid-cols-2 gap-3">
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-4xl font-black gradient-text">{stats.total}</div>
            <div className="text-[10px] text-[var(--golf-text-secondary)] uppercase tracking-[0.15em] mt-1">Total Shots</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="flex items-center justify-center gap-1">
              <Target className="w-5 h-5 text-[var(--golf-neon)]" />
              <span className="text-4xl font-black text-[var(--golf-neon)]">{stats.perfectRate}</span>
              <Percent className="w-4 h-4 text-[var(--golf-neon)]" />
            </div>
            <div className="text-[10px] text-[var(--golf-text-secondary)] uppercase tracking-[0.15em] mt-1">Perfect Impact</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="flex items-center justify-center gap-1">
              <TrendingUp className="w-5 h-5 text-[var(--golf-cyan)]" />
              <span className="text-4xl font-black text-[var(--golf-cyan)]">{stats.straightRate}</span>
              <Percent className="w-4 h-4 text-[var(--golf-cyan)]" />
            </div>
            <div className="text-[10px] text-[var(--golf-text-secondary)] uppercase tracking-[0.15em] mt-1">Straight</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-black text-[var(--golf-magenta)]">{stats.mostUsedClub}</div>
            <div className="text-[10px] text-[var(--golf-text-secondary)] uppercase tracking-[0.15em] mt-1">Most Used</div>
          </div>
        </section>

        {/* Error Matrix */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 bg-[var(--golf-error)] rounded-full" />
            <h2 className="text-xs font-bold text-[var(--golf-text-secondary)] uppercase tracking-[0.15em]">
              Miss Pattern Matrix
            </h2>
          </div>
          <div className="glass-card rounded-xl p-4 overflow-x-auto">
            <div className="min-w-[300px]">
              <div className="grid grid-cols-5 gap-1.5 mb-2">
                <div></div>
                {IMPACT_QUALITIES.filter(i => i.id !== 'perfect').map(impact => (
                  <div key={impact.id} className="text-[10px] text-[var(--golf-text-secondary)] text-center truncate font-medium">
                    {impact.label}
                  </div>
                ))}
              </div>
              {LIE_CONDITIONS.map(lie => (
                <div key={lie.id} className="grid grid-cols-5 gap-1.5 mb-1.5">
                  <div className="text-[10px] text-[var(--golf-text-secondary)] flex items-center font-medium">
                    {lie.label}
                  </div>
                  {IMPACT_QUALITIES.filter(i => i.id !== 'perfect').map(impact => (
                    <MatrixCell
                      key={`${lie.id}-${impact.id}`}
                      count={matrixData.matrix[lie.id]?.[impact.id] || 0}
                      max={matrixData.maxCount}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Shot History */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 bg-[var(--golf-cyan)] rounded-full" />
            <h2 className="text-xs font-bold text-[var(--golf-text-secondary)] uppercase tracking-[0.15em]">
              Shot History ({todayShots.length})
            </h2>
          </div>
          <div className="space-y-2">
            {todayShots.length === 0 ? (
              <div className="glass-card rounded-xl text-center text-[var(--golf-text-secondary)] py-12">
                No shots logged today
              </div>
            ) : (
              [...todayShots].reverse().map(shot => (
                <ShotCard key={shot.id} shot={shot} onDelete={deleteShot} />
              ))
            )}
          </div>
        </section>

        {/* Reset Button */}
        {todayShots.length > 0 && (
          <section className="pb-6">
            <button
              onClick={resetRound}
              className="w-full py-4 border-2 border-[var(--golf-error)]/50 text-[var(--golf-error)] rounded-xl font-bold
                hover:bg-[var(--golf-error)]/10 transition-all btn-press tracking-wide"
            >
              START NEW ROUND
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
