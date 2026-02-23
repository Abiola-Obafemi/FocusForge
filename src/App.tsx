/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Timer as TimerIcon, 
  BarChart3, 
  Home as HomeIcon, 
  Play, 
  Pause, 
  X, 
  Zap, 
  Flame, 
  Coins,
  ChevronLeft,
  ListTodo,
  Plus,
  Trash2,
  CheckCircle2,
  Brain,
  Hammer,
  Settings as SettingsIcon,
  ExternalLink,
  Volume2,
  VolumeX,
  Smartphone,
  Palette
} from 'lucide-react';
import { useGameState } from './hooks/useGameState';
import { Screen, FOCUS_TIME, XP_PER_SESSION, XP_PER_LEVEL, Task } from './types';
import { soundService } from './services/soundService';
import { Creature } from './components/Creature';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const { state, addXP, addTask, deleteTask, setActiveTask, updateCreatureName, updateSettings } = useGameState();

  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', state.settings.themeColor);
  }, [state.settings.themeColor]);

  return (
    <div className="min-h-screen max-w-md mx-auto bg-slate-50 flex flex-col relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-secondary/5 rounded-full blur-3xl -z-10" />

      <main className="flex-1 flex flex-col p-6 pb-24">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col"
            >
              <HomeScreen 
                state={state} 
                onStartTimer={() => setCurrentScreen('timer')}
                onViewStats={() => setCurrentScreen('stats')}
                onManageTasks={() => setCurrentScreen('tasks')}
                onSelectTask={setActiveTask}
              />
            </motion.div>
          )}
          {currentScreen === 'timer' && (
            <motion.div
              key="timer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col"
            >
              <TimerScreen 
                level={state.level}
                themeColor={state.settings.themeColor}
                activeTask={state.tasks.find(t => t.id === state.activeTaskId)}
                onComplete={() => {
                  addXP(XP_PER_SESSION, FOCUS_TIME);
                  setCurrentScreen('home');
                }}
                onCancel={() => setCurrentScreen('home')}
              />
            </motion.div>
          )}
          {currentScreen === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <StatsScreen 
                state={state} 
                onBack={() => setCurrentScreen('home')}
              />
            </motion.div>
          )}
          {currentScreen === 'tasks' && (
            <motion.div
              key="tasks"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <TasksScreen 
                state={state}
                onBack={() => setCurrentScreen('home')}
                onAddTask={addTask}
                onDeleteTask={deleteTask}
                onSelectTask={(id) => {
                  setActiveTask(id);
                  setCurrentScreen('home');
                }}
              />
            </motion.div>
          )}
          {currentScreen === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <SettingsScreen 
                state={state}
                onBack={() => setCurrentScreen('home')}
                onUpdateCreatureName={updateCreatureName}
                onUpdateSettings={updateSettings}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation Bar */}
      {currentScreen !== 'timer' && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-lg border-t border-slate-200 px-8 py-4 flex justify-around items-center z-50">
          <NavButton 
            active={currentScreen === 'home'} 
            onClick={() => setCurrentScreen('home')}
            icon={<HomeIcon size={24} />}
            label="Home"
          />
          <NavButton 
            active={currentScreen === 'tasks'} 
            onClick={() => setCurrentScreen('tasks')}
            icon={<ListTodo size={24} />}
            label="Tasks"
          />
          <NavButton 
            active={currentScreen === 'stats'} 
            onClick={() => setCurrentScreen('stats')}
            icon={<BarChart3 size={24} />}
            label="Stats"
          />
          <NavButton 
            active={currentScreen === 'settings'} 
            onClick={() => setCurrentScreen('settings')}
            icon={<SettingsIcon size={24} />}
            label="Settings"
          />
        </nav>
      )}
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-primary' : 'text-slate-400'}`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      {active && <motion.div layoutId="nav-indicator" className="w-1 h-1 bg-primary rounded-full" />}
    </button>
  );
}

function HomeScreen({ state, onStartTimer, onViewStats, onManageTasks, onSelectTask }: { state: any; onStartTimer: () => void; onViewStats: () => void; onManageTasks: () => void; onSelectTask: (id: string | null) => void }) {
  const progress = (state.xp % XP_PER_LEVEL) / XP_PER_LEVEL * 100;
  const activeTask = state.tasks.find((t: Task) => t.id === state.activeTaskId);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/10 rounded-xl blur-lg" />
              <Brain className="text-primary relative" size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-display font-black tracking-tight text-dark leading-none">FocusForge</h1>
              <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-wider">Level Up Your Mind</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
            <Flame className="text-orange-500" size={16} />
            <span className="text-sm font-bold text-dark">{state.streak}</span>
          </div>
        </div>
      </header>

      {/* Creature Display */}
      <div className="flex flex-col items-center justify-center py-4 relative">
        <div className="absolute inset-0 bg-radial-gradient from-primary/5 to-transparent rounded-full blur-3xl" />
        <Creature level={state.level} color={state.settings.themeColor} />
        <div className="mt-2 text-center">
          <h2 className="text-xl font-display font-black text-dark">{state.creature.name}</h2>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Stage {state.level >= 10 ? 3 : state.level >= 5 ? 2 : 1} {state.creature.type}</p>
        </div>
      </div>

      {/* User Status Card */}
      <div className="glass rounded-3xl p-6 flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Level</span>
            <span className="text-4xl font-display font-black text-dark leading-none">{state.level}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total XP</span>
            <span className="text-xl font-display font-bold text-primary">{state.xp}</span>
          </div>
        </div>
        
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-primary"
          />
        </div>
        <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">
          {XP_PER_LEVEL - (state.xp % XP_PER_LEVEL)} XP to Level {state.level + 1}
        </p>
      </div>

      {/* Task Selection */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-sm font-bold text-dark uppercase tracking-wider">Current Task</h3>
          <button onClick={onManageTasks} className="text-xs font-bold text-primary uppercase tracking-wider">Manage</button>
        </div>
        
        {activeTask ? (
          <div className="glass rounded-2xl p-4 flex items-center justify-between border-l-4 border-l-primary">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <CheckCircle2 size={18} />
              </div>
              <span className="font-bold text-dark">{activeTask.title}</span>
            </div>
            <button onClick={() => onSelectTask(null)} className="text-slate-400 p-1">
              <X size={16} />
            </button>
          </div>
        ) : (
          <button 
            onClick={onManageTasks}
            className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center gap-2 text-slate-400 hover:border-primary hover:text-primary transition-colors"
          >
            <Plus size={18} />
            <span className="text-sm font-bold uppercase tracking-wider">Select a task to focus</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-500">
            <Flame size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Streak</span>
            <span className="text-lg font-display font-bold">{state.streak} Days</span>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600">
            <Coins size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Coins</span>
            <span className="text-lg font-display font-bold">{state.coins}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 mt-4">
        <button 
          onClick={onStartTimer}
          className="w-full py-6 bg-primary text-white rounded-3xl font-display font-bold text-xl shadow-2xl shadow-primary/40 flex items-center justify-center gap-3 active:scale-95 transition-transform"
        >
          <TimerIcon size={28} />
          Start Focus Session
        </button>
      </div>

      <AdPlaceholder />
    </div>
  );
}

function TimerScreen({ level, themeColor, activeTask, onComplete, onCancel }: { level: number; themeColor: string; activeTask?: Task; onComplete: () => void; onCancel: () => void }) {
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsFinished(true);
      setIsActive(false);
      soundService.playEnd();
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => {
    if (!isActive) {
      soundService.playStart();
    } else {
      soundService.playPause();
    }
    setIsActive(!isActive);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((FOCUS_TIME - timeLeft) / FOCUS_TIME) * 100;

  if (isFinished) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
        <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center shadow-2xl shadow-accent/40">
          <Trophy className="text-white" size={48} />
        </div>
        <div>
          <h2 className="text-4xl font-display font-black text-dark">Well done!</h2>
          <p className="text-slate-500 font-medium mt-2">You focused for 25 minutes.</p>
          {activeTask && (
            <div className="mt-2 px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold inline-block">
              Task: {activeTask.title}
            </div>
          )}
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 text-primary font-bold text-2xl">
            <Zap size={24} />
            +10 XP
          </div>
          <div className="flex items-center gap-2 text-yellow-600 font-bold text-xl">
            <Coins size={20} />
            +5 Coins
          </div>
        </div>
        <button 
          onClick={onComplete}
          className="btn-primary w-full mt-8"
        >
          Claim Rewards
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-between py-8">
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-xl font-display font-bold text-slate-400 uppercase tracking-widest">Focus Session</h2>
        <div className="px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">25 Minutes</div>
        {activeTask && (
          <div className="text-dark font-bold mt-2">Working on: {activeTask.title}</div>
        )}
      </div>

      <div className="relative flex flex-col items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80">
          {/* Progress Ring */}
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="160"
              cy="160"
              r="145"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-slate-100"
            />
            <motion.circle
              cx="160"
              cy="160"
              r="145"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray="911"
              animate={{ strokeDashoffset: 911 - (911 * progress) / 100 }}
              className="text-primary"
              strokeLinecap="round"
            />
          </svg>
        </div>
        
        <div className="relative z-10 flex flex-col items-center gap-4">
          <Creature level={level} isFocusing={isActive} color={themeColor} />
          <span className="text-6xl font-display font-black text-dark tabular-nums">
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>

      <div className="flex flex-col w-full gap-4">
        <div className="flex gap-4">
          <button 
            onClick={toggleTimer}
            className={`flex-1 py-5 rounded-3xl font-display font-bold text-xl flex items-center justify-center gap-3 transition-all ${
              isActive ? 'bg-slate-100 text-slate-600' : 'bg-primary text-white shadow-xl shadow-primary/30'
            }`}
          >
            {isActive ? <><Pause size={24} /> Pause</> : <><Play size={24} /> Start</>}
          </button>
          
          <button 
            onClick={onCancel}
            className="w-20 bg-white text-slate-400 border-2 border-slate-100 rounded-3xl flex items-center justify-center active:scale-95 transition-transform"
          >
            <X size={24} />
          </button>
        </div>
        <p className="text-center text-slate-400 text-xs font-medium">Stay focused, don't leave the app!</p>
      </div>
    </div>
  );
}

function TasksScreen({ state, onBack, onAddTask, onDeleteTask, onSelectTask }: { state: any; onBack: () => void; onAddTask: (title: string) => void; onDeleteTask: (id: string) => void; onSelectTask: (id: string) => void }) {
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      onAddTask(newTaskTitle.trim());
      setNewTaskTitle('');
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white rounded-xl border border-slate-100 text-slate-600">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-display font-extrabold text-dark">Manage Tasks</h1>
      </header>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input 
          type="text" 
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Enter task name..."
          className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary font-medium"
        />
        <button type="submit" className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20">
          <Plus size={24} />
        </button>
      </form>

      <div className="flex flex-col gap-3">
        {state.tasks.length === 0 ? (
          <div className="text-center py-12 text-slate-400 flex flex-col items-center gap-3">
            <ListTodo size={48} className="opacity-20" />
            <p className="font-medium">No tasks yet. Add one to start focusing!</p>
          </div>
        ) : (
          state.tasks.map((task: Task) => (
            <div key={task.id} className="glass rounded-2xl p-4 flex items-center justify-between group">
              <div className="flex flex-col">
                <span className="font-bold text-dark">{task.title}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {Math.floor(task.totalFocusTime / 60)}m focused • {task.completedSessions} sessions
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => onSelectTask(task.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                    state.activeTaskId === task.id 
                    ? 'bg-primary text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-primary/10 hover:text-primary'
                  }`}
                >
                  {state.activeTaskId === task.id ? 'Selected' : 'Select'}
                </button>
                <button onClick={() => onDeleteTask(task.id)} className="p-1.5 text-slate-300 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function StatsScreen({ state, onBack }: { state: any; onBack: () => void }) {
  const totalFocusMinutes = state.tasks.reduce((acc: number, t: Task) => acc + Math.floor(t.totalFocusTime / 60), 0);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white rounded-xl border border-slate-100 text-slate-600">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-display font-extrabold text-dark">Your Statistics</h1>
      </header>

      <div className="grid grid-cols-1 gap-4">
        <StatCard 
          icon={<Trophy className="text-yellow-500" />} 
          label="Current Level" 
          value={state.level} 
          subValue={`Total XP: ${state.xp}`}
        />
        <StatCard 
          icon={<Flame className="text-orange-500" />} 
          label="Daily Streak" 
          value={`${state.streak} Days`} 
          subValue="Keep it going!"
        />
        <StatCard 
          icon={<TimerIcon className="text-primary" />} 
          label="Total Focus" 
          value={`${totalFocusMinutes}m`} 
          subValue="Across all tasks"
        />
      </div>

      {state.tasks.length > 0 && (
        <div className="glass rounded-3xl p-6 flex flex-col gap-4">
          <h3 className="font-display font-bold text-dark uppercase tracking-wider text-sm">Focus by Task</h3>
          <div className="flex flex-col gap-4">
            {state.tasks.map((task: Task) => (
              <div key={task.id} className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-dark">{task.title}</span>
                  <span className="text-primary">{Math.floor(task.totalFocusTime / 60)}m</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(task.totalFocusTime / (totalFocusMinutes * 60 || 1)) * 100}%` }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="glass rounded-3xl p-6 flex flex-col gap-4">
        <h3 className="font-display font-bold text-dark">Weekly Progress</h3>
        <div className="flex items-end justify-between h-32 gap-2">
          {[40, 70, 30, 90, 50, 20, 10].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                className={`w-full rounded-t-lg ${i === 6 ? 'bg-primary' : 'bg-slate-200'}`}
              />
              <span className="text-[10px] font-bold text-slate-400 uppercase">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <AdPlaceholder />
    </div>
  );
}

function StatCard({ icon, label, value, subValue }: { icon: React.ReactNode; label: string; value: string | number; subValue: string }) {
  return (
    <div className="glass rounded-3xl p-6 flex items-center gap-5">
      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center shadow-inner">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        <span className="text-2xl font-display font-black text-dark leading-tight">{value}</span>
        <span className="text-xs text-slate-400 font-medium">{subValue}</span>
      </div>
    </div>
  );
}

function SettingsScreen({ state, onBack, onUpdateCreatureName, onUpdateSettings }: { state: any; onBack: () => void; onUpdateCreatureName: (name: string) => void; onUpdateSettings: (settings: any) => void }) {
  const [name, setName] = useState(state.creature.name);

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onUpdateCreatureName(name.trim());
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white rounded-xl border border-slate-100 text-slate-600">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-display font-extrabold text-dark">Settings</h1>
      </header>

      <div className="flex flex-col gap-6">
        {/* Creature Customization */}
        <section className="glass rounded-3xl p-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-dark uppercase tracking-wider flex items-center gap-2">
            <Brain size={18} className="text-primary" />
            Creature Customization
          </h3>
          <form onSubmit={handleNameSubmit} className="flex gap-2">
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Creature Name"
              className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary font-medium text-sm"
            />
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider">
              Save
            </button>
          </form>
        </section>

        {/* App Settings */}
        <section className="glass rounded-3xl p-6 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-dark uppercase tracking-wider flex items-center gap-2">
            <SettingsIcon size={18} className="text-primary" />
            App Preferences
          </h3>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {state.settings.soundEnabled ? <Volume2 size={20} className="text-slate-400" /> : <VolumeX size={20} className="text-slate-400" />}
                <span className="text-sm font-bold text-slate-600">Sound Effects</span>
              </div>
              <button 
                onClick={() => onUpdateSettings({ soundEnabled: !state.settings.soundEnabled })}
                className={`w-12 h-6 rounded-full transition-colors relative ${state.settings.soundEnabled ? 'bg-primary' : 'bg-slate-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${state.settings.soundEnabled ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone size={20} className="text-slate-400" />
                <span className="text-sm font-bold text-slate-600">Vibration</span>
              </div>
              <button 
                onClick={() => onUpdateSettings({ vibrationEnabled: !state.settings.vibrationEnabled })}
                className={`w-12 h-6 rounded-full transition-colors relative ${state.settings.vibrationEnabled ? 'bg-primary' : 'bg-slate-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${state.settings.vibrationEnabled ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Palette size={20} className="text-slate-400" />
                <span className="text-sm font-bold text-slate-600">Theme Color</span>
              </div>
              <div className="flex gap-2">
                {['#3b82f6', '#ef4444', '#10b981', '#f59e0b'].map(color => (
                  <button 
                    key={color}
                    onClick={() => onUpdateSettings({ themeColor: color })}
                    className={`w-6 h-6 rounded-full border-2 ${state.settings.themeColor === color ? 'border-dark' : 'border-transparent'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Credits & Legal */}
        <section className="flex flex-col items-center gap-6 mt-4">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Developed By</span>
            <span className="text-xl font-display font-black text-dark tracking-tighter">ABØ Studios</span>
          </div>

          <a 
            href="https://abiola-obafemi.github.io/focusforge-privacypolicypage/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider hover:underline"
          >
            Privacy Policy
            <ExternalLink size={14} />
          </a>

          <div className="text-[10px] text-slate-400 font-medium">
            Version 1.0.0 • © 2026 FocusForge
          </div>
        </section>
      </div>
    </div>
  );
}

function AdPlaceholder() {
  return (
    <div className="w-full h-24 bg-slate-100 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 gap-1">
      <span className="text-[10px] font-bold uppercase tracking-widest">Advertisement</span>
      <span className="text-xs italic">Support FocusForge</span>
    </div>
  );
}
