import { Header } from '../components/Header';
import { NeonButton } from '../components/ui/NeonButton';
import { useGolfStore } from '../stores/useGolfStore';
import { CLUBS, LIE_CONDITIONS, IMPACT_QUALITIES, TRAJECTORIES } from '../types';
import type { LieCondition, ImpactQuality, Trajectory } from '../types';
import { Target, TrendingUp } from 'lucide-react';

interface InputScreenProps {
  onAnalyticsClick: () => void;
}

export function InputScreen({ onAnalyticsClick }: InputScreenProps) {
  const {
    currentInput,
    setClub,
    setLieCondition,
    setImpactQuality,
    setTrajectory,
    logShot,
  } = useGolfStore();

  return (
    <div className="flex flex-col h-full min-h-screen">
      <Header onAnalyticsClick={onAnalyticsClick} />

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5">
        {/* Club Selector */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 bg-[var(--golf-neon)] rounded-full" />
            <h2 className="text-xs font-bold text-[var(--golf-text-secondary)] uppercase tracking-[0.15em]">
              Club Selection
            </h2>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {CLUBS.map((club) => (
              <NeonButton
                key={club}
                variant="neon"
                size="sm"
                selected={currentInput.club === club}
                onClick={() => setClub(club)}
                className="shrink-0"
              >
                {club}
              </NeonButton>
            ))}
          </div>
        </section>

        {/* Lie Selector */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 bg-[var(--golf-cyan)] rounded-full" />
            <h2 className="text-xs font-bold text-[var(--golf-text-secondary)] uppercase tracking-[0.15em]">
              Lie Condition
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {LIE_CONDITIONS.map((lie) => (
              <NeonButton
                key={lie.id}
                variant="default"
                size="sm"
                selected={currentInput.lieCondition === lie.id}
                onClick={() => setLieCondition(lie.id as LieCondition)}
                fullWidth
              >
                {lie.label}
              </NeonButton>
            ))}
          </div>
        </section>

        {/* Impact & Trajectory Grid */}
        <section className="flex gap-3">
          {/* Impact Column */}
          <div className="flex-1">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Target className="w-4 h-4 text-[var(--golf-cyan)]" />
              <h2 className="text-xs font-bold text-[var(--golf-cyan)] uppercase tracking-[0.15em]">
                Impact
              </h2>
            </div>
            <div className="space-y-2">
              {IMPACT_QUALITIES.map((impact) => (
                <NeonButton
                  key={impact.id}
                  variant={impact.id === 'perfect' ? 'neon' : 'error'}
                  size="lg"
                  selected={currentInput.impactQuality === impact.id}
                  onClick={() => setImpactQuality(impact.id as ImpactQuality)}
                  fullWidth
                >
                  {impact.label}
                </NeonButton>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="w-px bg-gradient-to-b from-transparent via-[var(--golf-text-secondary)]/30 to-transparent" />

          {/* Trajectory Column */}
          <div className="flex-1">
            <div className="flex items-center justify-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-[var(--golf-magenta)]" />
              <h2 className="text-xs font-bold text-[var(--golf-magenta)] uppercase tracking-[0.15em]">
                Trajectory
              </h2>
            </div>
            <div className="space-y-2">
              {TRAJECTORIES.map((traj) => {
                let variant: 'neon' | 'cyan' | 'magenta' = 'neon';
                if (traj.id === 'slice' || traj.id === 'push') variant = 'cyan';
                if (traj.id === 'hook' || traj.id === 'pull') variant = 'magenta';

                return (
                  <NeonButton
                    key={traj.id}
                    variant={variant}
                    size="lg"
                    selected={currentInput.trajectory === traj.id}
                    onClick={() => setTrajectory(traj.id as Trajectory)}
                    fullWidth
                  >
                    {traj.label}
                  </NeonButton>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Submit Button */}
      <div className="px-4 pb-6 pt-2 safe-area-bottom">
        <button
          onClick={logShot}
          className="w-full py-5 bg-gradient-to-r from-[var(--golf-neon)] to-[#9EFF00] text-[var(--golf-bg)] text-xl font-black rounded-2xl
            btn-press
            shadow-[0_0_30px_rgba(204,255,0,0.4),0_4px_20px_rgba(0,0,0,0.3)]
            hover:shadow-[0_0_40px_rgba(204,255,0,0.6),0_4px_30px_rgba(0,0,0,0.4)]
            transition-shadow duration-300
            tracking-wider"
        >
          LOG SHOT
        </button>
      </div>
    </div>
  );
}
