export type Screen = 'home' | 'timer' | 'stats' | 'tasks' | 'settings';

export interface Task {
  id: string;
  title: string;
  completedSessions: number;
  totalFocusTime: number; // in seconds
}

export interface Creature {
  name: string;
  type: 'ember' | 'spark' | 'flame'; // Different types of creatures
  evolutionStage: number;
}

export interface Settings {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  themeColor: string;
}

export interface GameState {
  xp: number;
  level: number;
  streak: number;
  coins: number;
  lastFocusDate: string | null; // ISO string
  tasks: Task[];
  activeTaskId: string | null;
  creature: Creature;
  settings: Settings;
}

export const XP_PER_LEVEL = 100;
export const XP_PER_SESSION = 10;
export const FOCUS_TIME = 25 * 60; // 25 minutes in seconds
