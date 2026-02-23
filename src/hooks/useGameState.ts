import { useState, useEffect } from 'react';
import { GameState, XP_PER_LEVEL } from '../types';

const STORAGE_KEY = 'focus_forge_lite_state';

const initialState: GameState = {
  xp: 0,
  level: 1,
  streak: 0,
  coins: 0,
  lastFocusDate: null,
  tasks: [],
  activeTaskId: null,
  creature: {
    name: 'Sparky',
    type: 'spark',
    evolutionStage: 1,
  },
  settings: {
    soundEnabled: true,
    vibrationEnabled: true,
    themeColor: '#3b82f6',
  },
};

export function useGameState() {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migration for old state
        return {
          ...initialState,
          ...parsed,
          tasks: parsed.tasks || [],
          activeTaskId: parsed.activeTaskId || null,
          settings: { ...initialState.settings, ...parsed.settings },
        };
      } catch (e) {
        return initialState;
      }
    }
    return initialState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addTask = (title: string) => {
    setState(prev => ({
      ...prev,
      tasks: [...prev.tasks, { id: crypto.randomUUID(), title, completedSessions: 0, totalFocusTime: 0 }],
    }));
  };

  const deleteTask = (id: string) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== id),
      activeTaskId: prev.activeTaskId === id ? null : prev.activeTaskId,
    }));
  };

  const setActiveTask = (id: string | null) => {
    setState(prev => ({ ...prev, activeTaskId: id }));
  };

  const updateCreatureName = (name: string) => {
    setState(prev => ({
      ...prev,
      creature: { ...prev.creature, name }
    }));
  };

  const updateSettings = (settings: Partial<GameState['settings']>) => {
    setState(prev => ({
      ...prev,
      settings: { ...prev.settings, ...settings }
    }));
  };

  const addXP = (amount: number, focusSeconds: number) => {
    setState(prev => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
      
      // Update streak
      const today = new Date().toISOString().split('T')[0];
      let newStreak = prev.streak;
      
      if (prev.lastFocusDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        if (prev.lastFocusDate === yesterdayStr) {
          newStreak += 1;
        } else if (!prev.lastFocusDate) {
          newStreak = 1;
        } else {
          newStreak = 1;
        }
      }

      // Update task stats
      const updatedTasks = prev.tasks.map(task => {
        if (task.id === prev.activeTaskId) {
          return {
            ...task,
            completedSessions: task.completedSessions + 1,
            totalFocusTime: task.totalFocusTime + focusSeconds,
          };
        }
        return task;
      });

      return {
        ...prev,
        xp: newXP,
        level: newLevel,
        streak: newStreak,
        coins: prev.coins + Math.floor(amount / 2),
        lastFocusDate: today,
        tasks: updatedTasks,
      };
    });
  };

  return { state, addXP, addTask, deleteTask, setActiveTask, updateCreatureName, updateSettings };
}
