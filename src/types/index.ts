// Club types
export const CLUBS = [
  '1W', '3W', '5W', '7W',
  'UT', '3I', '4I', '5I', '6I', '7I', '8I', '9I',
  'PW', 'AW', 'SW', 'LW',
  'PT'
] as const;

export type Club = typeof CLUBS[number];

// Lie conditions
export const LIE_CONDITIONS = [
  { id: 'flat', label: '平坦', labelEn: 'Flat' },
  { id: 'toe_up', label: '爪先上', labelEn: 'Toe Up' },
  { id: 'toe_down', label: '爪先下', labelEn: 'Toe Down' },
  { id: 'left_up', label: '左足上', labelEn: 'Left Up' },
  { id: 'left_down', label: '左足下', labelEn: 'Left Down' },
  { id: 'deep_rough', label: '深ラフ', labelEn: 'Deep Rough' },
] as const;

export type LieCondition = typeof LIE_CONDITIONS[number]['id'];

// Impact quality
export const IMPACT_QUALITIES = [
  { id: 'perfect', label: '芯', labelEn: 'Perfect', color: 'golf-neon' },
  { id: 'duff', label: 'ダフリ', labelEn: 'Duff', color: 'golf-error' },
  { id: 'top', label: 'トップ', labelEn: 'Top', color: 'golf-error' },
  { id: 'shank', label: 'シャンク', labelEn: 'Shank', color: 'golf-error' },
  { id: 'sky_ball', label: '天ぷら', labelEn: 'Sky Ball', color: 'golf-error' },
] as const;

export type ImpactQuality = typeof IMPACT_QUALITIES[number]['id'];

// Trajectory
export const TRAJECTORIES = [
  { id: 'straight', label: 'ストレート', labelEn: 'Straight', color: 'golf-neon' },
  { id: 'slice', label: 'スライス', labelEn: 'Slice', color: 'golf-cyan' },
  { id: 'hook', label: 'フック', labelEn: 'Hook', color: 'golf-magenta' },
  { id: 'push', label: 'プッシュ', labelEn: 'Push', color: 'golf-cyan' },
  { id: 'pull', label: 'プル', labelEn: 'Pull', color: 'golf-magenta' },
] as const;

export type Trajectory = typeof TRAJECTORIES[number]['id'];

// Shot log entry
export interface ShotLog {
  id: string;
  timestamp: number;
  holeNumber: number;
  strokeNumber: number;
  club: Club;
  lieCondition: LieCondition;
  impactQuality: ImpactQuality;
  trajectory: Trajectory;
  note?: string;
}

// Current input state
export interface CurrentInput {
  club: Club;
  lieCondition: LieCondition;
  impactQuality: ImpactQuality;
  trajectory: Trajectory;
}

// Round state
export interface RoundState {
  holeNumber: number;
  strokeNumber: number;
  par: number;
}

// Par for each hole (default course)
export const DEFAULT_PARS: number[] = [4, 4, 3, 5, 4, 4, 3, 4, 5, 4, 4, 3, 5, 4, 4, 3, 4, 5];
