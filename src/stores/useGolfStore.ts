import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ShotLog, CurrentInput, Club, LieCondition, ImpactQuality, Trajectory } from '../types';
import { DEFAULT_PARS } from '../types';

interface GolfState {
  // Round state
  holeNumber: number;
  strokeNumber: number;
  pars: number[];

  // Current input selection
  currentInput: CurrentInput;

  // Shot logs
  shots: ShotLog[];

  // Actions
  setClub: (club: Club) => void;
  setLieCondition: (lie: LieCondition) => void;
  setImpactQuality: (impact: ImpactQuality) => void;
  setTrajectory: (trajectory: Trajectory) => void;

  logShot: () => void;
  nextHole: () => void;
  previousHole: () => void;
  setHole: (hole: number) => void;

  resetRound: () => void;
  deleteShot: (id: string) => void;

  // Computed
  getCurrentPar: () => number;
  getShotsForHole: (hole: number) => ShotLog[];
  getTodayShots: () => ShotLog[];
}

const DEFAULT_INPUT: CurrentInput = {
  club: '7I',
  lieCondition: 'flat',
  impactQuality: 'perfect',
  trajectory: 'straight',
};

// Generate unique ID
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

// Get today's start timestamp (midnight)
const getTodayStart = (): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today.getTime();
};

export const useGolfStore = create<GolfState>()(
  persist(
    (set, get) => ({
      // Initial state
      holeNumber: 1,
      strokeNumber: 1,
      pars: DEFAULT_PARS,
      currentInput: { ...DEFAULT_INPUT },
      shots: [],

      // Input setters
      setClub: (club) => set((state) => ({
        currentInput: { ...state.currentInput, club }
      })),

      setLieCondition: (lieCondition) => set((state) => ({
        currentInput: { ...state.currentInput, lieCondition }
      })),

      setImpactQuality: (impactQuality) => set((state) => ({
        currentInput: { ...state.currentInput, impactQuality }
      })),

      setTrajectory: (trajectory) => set((state) => ({
        currentInput: { ...state.currentInput, trajectory }
      })),

      // Log a shot
      logShot: () => {
        const state = get();
        const newShot: ShotLog = {
          id: generateId(),
          timestamp: Date.now(),
          holeNumber: state.holeNumber,
          strokeNumber: state.strokeNumber,
          club: state.currentInput.club,
          lieCondition: state.currentInput.lieCondition,
          impactQuality: state.currentInput.impactQuality,
          trajectory: state.currentInput.trajectory,
        };

        // Trigger haptic feedback if available
        if (navigator.vibrate) {
          navigator.vibrate(50);
        }

        set((state) => ({
          shots: [...state.shots, newShot],
          strokeNumber: state.strokeNumber + 1,
          // Reset lie, impact, trajectory to defaults but keep club
          currentInput: {
            ...state.currentInput,
            lieCondition: 'flat',
            impactQuality: 'perfect',
            trajectory: 'straight',
          }
        }));
      },

      // Hole navigation
      nextHole: () => set((state) => ({
        holeNumber: Math.min(state.holeNumber + 1, 18),
        strokeNumber: 1,
        currentInput: { ...DEFAULT_INPUT }
      })),

      previousHole: () => set((state) => ({
        holeNumber: Math.max(state.holeNumber - 1, 1),
        strokeNumber: 1,
        currentInput: { ...DEFAULT_INPUT }
      })),

      setHole: (hole) => set(() => ({
        holeNumber: Math.max(1, Math.min(hole, 18)),
        strokeNumber: 1,
        currentInput: { ...DEFAULT_INPUT }
      })),

      // Reset round
      resetRound: () => set(() => ({
        holeNumber: 1,
        strokeNumber: 1,
        currentInput: { ...DEFAULT_INPUT },
        // Keep historical shots, don't clear them
      })),

      // Delete a shot
      deleteShot: (id) => set((state) => ({
        shots: state.shots.filter(shot => shot.id !== id)
      })),

      // Computed getters
      getCurrentPar: () => {
        const state = get();
        return state.pars[state.holeNumber - 1] || 4;
      },

      getShotsForHole: (hole) => {
        const state = get();
        const todayStart = getTodayStart();
        return state.shots.filter(
          shot => shot.holeNumber === hole && shot.timestamp >= todayStart
        );
      },

      getTodayShots: () => {
        const state = get();
        const todayStart = getTodayStart();
        return state.shots.filter(shot => shot.timestamp >= todayStart);
      },
    }),
    {
      name: 'golf-tech-logger-storage',
      version: 1,
    }
  )
);
