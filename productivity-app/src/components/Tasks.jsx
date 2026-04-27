import { useState } from 'react';
import { Plus, Circle, CheckCircle2, Calendar as CalIcon, TrendingUp, Flame, Zap, Target } from 'lucide-react';
import { useCloudStorage } from '../hooks/useCloudStorage';

export default function Tasks() {
  const [activeTab, setActiveTab] = useState('daily');
  const [newTask, setNewTask] = useState('');

  // --- Mock Data ---
  // In Phase 4, we will fetch this from your database
// We swapped useState for useCloudStorage and gave it a unique key: 'life_1471_tasks'
  const [tasks, setTasks] = useCloudStorage('life_1471_tasks', [
    { id: 1, text: 'Review React documentation', type: 'daily', status: 'done', impact: 'high' },
    { id: 2, text: 'Complete UI for Life-of-1471', type: 'daily', status: 'pending', impact: 'high' }
  ]);

  // --- Heatmap Logic (Mocking 52 weeks of data) ---
  const weeks = Array.from({ length: 52 }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5)) // Random activity level 0-4
  );

  const getHeatmapColor = (level) => {
    switch (level) {
      case 1: return 'bg-emerald-200';
      case 2: return 'bg-emerald-400';
      case 3: return 'bg-emerald-600';
      case 4: return 'bg-emerald-800';
      default: return 'bg-slate-100'; // Empty day
    }
  };

  // --- Task Actions ---
  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'done' ? 'pending' : 'done' } : t));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const newTaskObj = {
      id: Date.now(),
      text: newTask,
      type: activeTab,
      status: 'pending',
      impact: 'med' // Default impact
    };
    setTasks([...tasks, newTaskObj]);
    setNewTask('');
  };

  const filteredTasks = tasks.filter(t => t.type === activeTab);
  const completedCount = filteredTasks.filter(t => t.status === 'done').length;
  const progressPercentage = filteredTasks.length === 0 ? 0 : Math.round((completedCount / filteredTasks.length) * 100);

  return (
    <div className="max-w-5xl mx-auto p-8 animate-in fade-in duration-500">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-1">Progress & Tasks</h1>
          <p className="text-slate-500 font-medium">Track your consistency and manage your goals.</p>
        </div>
        <div className="flex items-center space-x-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-xl border border-orange-100">
          <Flame size={20} className="fill-orange-500" />
          <span className="font-bold">12 Day Streak</span>
        </div>
      </div>

      {/* THE GITHUB-STYLE HEATMAP */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 mb-8 overflow-x-auto">
        <div className="flex items-center justify-between mb-4 min-w-[700px]">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-2">
            <TrendingUp size={16} /> <span>Activity Heatmap (Last 365 Days)</span>
          </h2>
          <div className="text-sm font-medium text-slate-500">
            <span className="text-emerald-600 font-bold">482</span> Contributions
          </div>
        </div>
        
        <div className="flex gap-1 min-w-[700px]">
          {weeks.map((week, wIndex) => (
            <div key={wIndex} className="flex flex-col gap-1">
              {week.map((dayLevel, dIndex) => (
                <div 
                  key={dIndex} 
                  className={`w-3 h-3 rounded-sm ${getHeatmapColor(dayLevel)} hover:ring-2 hover:ring-slate-300 transition-all cursor-pointer`}
                  title={`Activity Level: ${dayLevel}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* TASK MANAGEMENT SECTION */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* Tabs */}
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          <button onClick={() => setActiveTab('daily')} className={`flex-1 py-4 font-semibold text-sm transition-colors ${activeTab === 'daily' ? 'border-b-2 border-indigo-600 text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}>
            <div className="flex items-center justify-center space-x-2"><Zap size={16} /> <span>Daily Focus</span></div>
          </button>
          <button onClick={() => setActiveTab('weekly')} className={`flex-1 py-4 font-semibold text-sm transition-colors ${activeTab === 'weekly' ? 'border-b-2 border-indigo-600 text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}>
            <div className="flex items-center justify-center space-x-2"><Target size={16} /> <span>Weekly Backlog</span></div>
          </button>
          <button onClick={() => setActiveTab('monthly')} className={`flex-1 py-4 font-semibold text-sm transition-colors ${activeTab === 'monthly' ? 'border-b-2 border-indigo-600 text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}>
            <div className="flex items-center justify-center space-x-2"><CalIcon size={16} /> <span>Monthly Goals</span></div>
          </button>
        </div>

        <div className="p-6">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">
              <span>{activeTab} Progress</span>
              <span className={progressPercentage === 100 ? 'text-emerald-500' : ''}>{progressPercentage}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div 
                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-700 ease-out" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Add Task Input */}
          <form onSubmit={addTask} className="relative mb-6">
            <input 
              type="text" 
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder={`Add a meaningful ${activeTab} task...`}
              className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-xl pl-4 pr-12 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            />
            <button type="submit" className="absolute right-2 top-2 bottom-2 bg-indigo-600 text-white rounded-lg px-2 hover:bg-indigo-700 transition-colors">
              <Plus size={20} />
            </button>
          </form>

          {/* Task List */}
          <div className="space-y-2">
            {filteredTasks.length === 0 ? (
              <p className="text-center text-slate-400 py-6 italic">No tasks here yet. Set a goal!</p>
            ) : (
              filteredTasks.map(task => (
                <div 
                  key={task.id} 
                  className={`group flex items-center justify-between p-3 rounded-xl border transition-all ${task.status === 'done' ? 'bg-slate-50 border-transparent opacity-60' : 'bg-white border-slate-100 hover:border-slate-300 shadow-sm'}`}
                >
                  <div className="flex items-center space-x-3 cursor-pointer flex-1" onClick={() => toggleTask(task.id)}>
                    {task.status === 'done' ? (
                      <CheckCircle2 className="text-emerald-500" size={22} />
                    ) : (
                      <Circle className="text-slate-300 group-hover:text-indigo-400 transition-colors" size={22} />
                    )}
                    <span className={`font-medium transition-all ${task.status === 'done' ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                      {task.text}
                    </span>
                  </div>
                  
                  {/* Impact Label */}
                  {task.status !== 'done' && (
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                      task.impact === 'high' ? 'bg-rose-100 text-rose-600' : 
                      task.impact === 'low' ? 'bg-slate-100 text-slate-500' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {task.impact} Impact
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

    </div>
  );
}