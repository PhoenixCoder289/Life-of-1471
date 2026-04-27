import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain, Moon, Timer as TimerIcon, Clock, Settings2, CheckCircle2, X } from 'lucide-react';
import { useCloudStorage } from '../hooks/useCloudStorage';

// ==========================================
// 1. STOPWATCH (Background-Safe)
// ==========================================
function Stopwatch() {
  const [time, setTime] = useState(0); 
  const [isRunning, setIsRunning] = useState(false);
  const lastTickRef = useRef(null);

  useEffect(() => {
    let interval;
    if (isRunning) {
      lastTickRef.current = Date.now();
      interval = setInterval(() => {
        const now = Date.now();
        setTime((prev) => prev + (now - lastTickRef.current));
        lastTickRef.current = now;
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (ms) => {
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${hours > 0 ? hours.toString().padStart(2, '0') + ':' : ''}${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-10 bg-white rounded-3xl shadow-sm border border-slate-200 w-full max-w-md">
      <h2 className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">Desk Time Tracker</h2>
      <p className="text-xs text-slate-400 mb-6 text-center">Runs continuously to track your total session.</p>
      <div className="text-7xl font-extrabold text-slate-800 tracking-tight tabular-nums mb-10">
        {formatTime(time)}
      </div>
      <div className="flex items-center space-x-6">
        <button onClick={() => setIsRunning(!isRunning)} className={`flex items-center justify-center w-16 h-16 rounded-full text-white shadow-lg transition-transform hover:scale-105 active:scale-95 ${isRunning ? 'bg-amber-500' : 'bg-indigo-600'}`}>
          {isRunning ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
        </button>
        <button onClick={() => { setIsRunning(false); setTime(0); }} className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all active:scale-95">
          <RotateCcw size={22} />
        </button>
      </div>
    </div>
  );
}

// ==========================================
// 2. CUSTOM TIMER (Background-Safe)
// ==========================================
function CustomTimer() {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isEditing, setIsEditing] = useState(true);
  const [input, setInput] = useState({ h: 0, m: 15, s: 0 });
  const lastTickRef = useRef(null);

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      lastTickRef.current = Date.now();
      interval = setInterval(() => {
        const now = Date.now();
        const delta = Math.floor((now - lastTickRef.current) / 1000);
        if (delta > 0) {
          setTimeLeft((prev) => {
            const newTime = prev - delta;
            if (newTime <= 0) {
              setIsRunning(false);
              setIsEditing(true);
              return 0;
            }
            return newTime;
          });
          lastTickRef.current = now;
        }
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const startTimer = () => {
    if (isEditing) {
      const totalSeconds = (input.h * 3600) + (input.m * 60) + input.s;
      if (totalSeconds > 0) {
        setTimeLeft(totalSeconds);
        setIsEditing(false);
        setIsRunning(true);
      }
    } else {
      setIsRunning(!isRunning);
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsEditing(true);
    setTimeLeft(0);
  };

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h.toString().padStart(2, '0') + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-10 bg-white rounded-3xl shadow-sm border border-slate-200 w-full max-w-md">
      <h2 className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">Time-Boxed Task</h2>
      <p className="text-xs text-slate-400 mb-6">For strictly bounded work limits.</p>
      
      {isEditing ? (
        <div className="flex items-center space-x-4 mb-10 text-4xl font-bold text-slate-700">
          <div className="flex flex-col items-center">
            <input type="number" min="0" max="24" value={input.h} onChange={(e) => setInput({...input, h: parseInt(e.target.value) || 0})} className="w-20 text-center bg-slate-50 border border-slate-200 rounded-xl p-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
            <span className="text-sm font-medium text-slate-400 mt-2">HR</span>
          </div>
          <span className="pb-8">:</span>
          <div className="flex flex-col items-center">
            <input type="number" min="0" max="59" value={input.m} onChange={(e) => setInput({...input, m: parseInt(e.target.value) || 0})} className="w-20 text-center bg-slate-50 border border-slate-200 rounded-xl p-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
            <span className="text-sm font-medium text-slate-400 mt-2">MIN</span>
          </div>
        </div>
      ) : (
        <div className="text-7xl font-extrabold text-slate-800 tracking-tight tabular-nums mb-10">
          {formatTime(timeLeft)}
        </div>
      )}

      <div className="flex items-center space-x-6">
        <button onClick={startTimer} className={`flex items-center justify-center w-16 h-16 rounded-full text-white shadow-lg transition-transform hover:scale-105 active:scale-95 ${isRunning ? 'bg-amber-500' : 'bg-indigo-600'}`}>
          {isRunning ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
        </button>
        <button onClick={resetTimer} className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all active:scale-95">
          <RotateCcw size={22} />
        </button>
      </div>
    </div>
  );
}

// ==========================================
// 3. POMODORO (Pomofocus Style + Settings)
// ==========================================
function Pomodoro() {
  const [settings, setSettings] = useState({ work: 25, shortBreak: 5, longBreak: 15 });
  const [showSettings, setShowSettings] = useState(false);
  const [timeLeft, setTimeLeft] = useState(settings.work * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('work');
  const lastTickRef = useRef(null);

  const themes = {
    work: { bg: 'bg-red-500', card: 'bg-red-400/20', button: 'text-red-500' },
    shortBreak: { bg: 'bg-teal-500', card: 'bg-teal-400/20', button: 'text-teal-500' },
    longBreak: { bg: 'bg-blue-500', card: 'bg-blue-400/20', button: 'text-blue-500' }
  };
  const currentTheme = themes[mode];

  useEffect(() => {
    let interval;
    if (isActive && timeLeft > 0) {
      lastTickRef.current = Date.now();
      interval = setInterval(() => {
        const now = Date.now();
        const delta = Math.floor((now - lastTickRef.current) / 1000);
        if (delta > 0) {
          setTimeLeft((prev) => {
            const newTime = prev - delta;
            if (newTime <= 0) {
              setIsActive(false);
              return 0;
            }
            return newTime;
          });
          lastTickRef.current = now;
        }
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const switchMode = (newMode) => {
    setMode(newMode);
    setIsActive(false);
    if (newMode === 'work') setTimeLeft(settings.work * 60);
    if (newMode === 'shortBreak') setTimeLeft(settings.shortBreak * 60);
    if (newMode === 'longBreak') setTimeLeft(settings.longBreak * 60);
  };

  const handleSettingsSave = () => {
    setShowSettings(false);
    switchMode(mode); // Reset current timer with new settings
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (showSettings) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-sm border border-slate-200 w-full max-w-md">
        <div className="flex justify-between w-full mb-6">
          <h2 className="text-lg font-bold text-slate-700">Timer Settings</h2>
          <button onClick={() => setShowSettings(false)} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
        </div>
        <div className="space-y-4 w-full">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-medium">Pomodoro (min)</span>
            <input type="number" value={settings.work} onChange={(e) => setSettings({...settings, work: e.target.value})} className="w-20 bg-slate-100 p-2 rounded-lg text-center outline-none focus:ring-2 focus:ring-red-400" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-medium">Short Break (min)</span>
            <input type="number" value={settings.shortBreak} onChange={(e) => setSettings({...settings, shortBreak: e.target.value})} className="w-20 bg-slate-100 p-2 rounded-lg text-center outline-none focus:ring-2 focus:ring-teal-400" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-medium">Long Break (min)</span>
            <input type="number" value={settings.longBreak} onChange={(e) => setSettings({...settings, longBreak: e.target.value})} className="w-20 bg-slate-100 p-2 rounded-lg text-center outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
        </div>
        <button onClick={handleSettingsSave} className="mt-8 w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors">Save Changes</button>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center p-10 rounded-3xl shadow-lg w-full max-w-md transition-colors duration-500 ${currentTheme.bg}`}>
      <div className="w-full flex justify-end mb-4">
        <button onClick={() => setShowSettings(true)} className="text-white/70 hover:text-white transition-colors">
          <Settings2 size={24} />
        </button>
      </div>
      <div className={`flex space-x-2 p-1 rounded-xl mb-8 transition-colors duration-500 ${currentTheme.card}`}>
        <button onClick={() => switchMode('work')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'work' ? 'bg-black/10 text-white' : 'text-white/70 hover:bg-black/5'}`}>Pomodoro</button>
        <button onClick={() => switchMode('shortBreak')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'shortBreak' ? 'bg-black/10 text-white' : 'text-white/70 hover:bg-black/5'}`}>Short Break</button>
        <button onClick={() => switchMode('longBreak')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'longBreak' ? 'bg-black/10 text-white' : 'text-white/70 hover:bg-black/5'}`}>Long Break</button>
      </div>
      <div className="text-8xl font-extrabold text-white tracking-tight tabular-nums mb-10 drop-shadow-sm">
        {formatTime(timeLeft)}
      </div>
      <button onClick={() => setIsActive(!isActive)} className={`flex items-center justify-center px-10 py-4 rounded-xl font-bold text-2xl shadow-lg transition-transform hover:scale-105 active:scale-95 uppercase tracking-wide bg-white ${currentTheme.button} ${isActive ? 'translate-y-1 shadow-none' : 'border-b-4 border-black/20'}`}>
        {isActive ? 'Pause' : 'Start'}
      </button>
    </div>
  );
}

// ==========================================
// MAIN PARENT COMPONENT
// ==========================================
export default function TimerSuite() {
  const [activeTool, setActiveTool] = useState('pomodoro');
  const [selectedTask, setSelectedTask] = useState(null);

  // 🧠 THE FIX: We pull the live tasks directly from Local Storage!
  // We use the exact same key ('life_1471_tasks') so it syncs perfectly.
  const [tasks] = useCloudStorage('life_1471_tasks', []);

  // Filter out completed tasks so you only link active ones
  const activeTasks = tasks.filter(t => t.status !== 'done');

  return (
    <div className="flex flex-col items-center h-full p-8 w-full max-w-3xl mx-auto overflow-y-auto">
      
      {/* TASK CONNECTOR MODULE */}
      <div className="w-full bg-white/70 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-slate-200 mb-8 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <CheckCircle2 className={selectedTask ? "text-indigo-500" : "text-slate-300"} size={24} />
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Working On</p>
            {selectedTask ? (
              <p className="text-slate-800 font-semibold">{selectedTask.text}</p>
            ) : (
              <p className="text-slate-400 italic">No task selected...</p>
            )}
          </div>
        </div>
        <select 
          className="bg-white border border-slate-200 text-slate-700 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none shadow-sm cursor-pointer"
          onChange={(e) => setSelectedTask(activeTasks.find(t => t.id === parseInt(e.target.value)))}
          defaultValue=""
        >
          <option value="" disabled>Link a Task...</option>
          {activeTasks.length === 0 ? (
            <option value="none" disabled>No active tasks available</option>
          ) : (
            activeTasks.map(task => (
              <option key={task.id} value={task.id}>
                {task.text} ({task.type})
              </option>
            ))
          )}
        </select>
      </div>

      {/* TOOL NAVIGATION */}
      <div className="flex bg-white/70 backdrop-blur-md p-1.5 rounded-2xl shadow-sm border border-slate-200 mb-12 w-full justify-between">
        <button onClick={() => setActiveTool('stopwatch')} className={`flex-1 flex justify-center items-center space-x-2 py-3 rounded-xl font-semibold transition-all ${activeTool === 'stopwatch' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}`}>
          <Clock size={18} /> <span>Stopwatch</span>
        </button>
        <button onClick={() => setActiveTool('timer')} className={`flex-1 flex justify-center items-center space-x-2 py-3 rounded-xl font-semibold transition-all ${activeTool === 'timer' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}`}>
          <TimerIcon size={18} /> <span>Custom Timer</span>
        </button>
        <button onClick={() => setActiveTool('pomodoro')} className={`flex-1 flex justify-center items-center space-x-2 py-3 rounded-xl font-semibold transition-all ${activeTool === 'pomodoro' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}`}>
          <Brain size={18} /> <span>Pomodoro</span>
        </button>
      </div>

      {/* RENDER ALL TOOLS */}
      <div className="w-full flex justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className={activeTool === 'stopwatch' ? 'block w-full flex justify-center' : 'hidden'}><Stopwatch /></div>
        <div className={activeTool === 'timer' ? 'block w-full flex justify-center' : 'hidden'}><CustomTimer /></div>
        <div className={activeTool === 'pomodoro' ? 'block w-full flex justify-center' : 'hidden'}><Pomodoro /></div>
      </div>
      
    </div>
  );
}