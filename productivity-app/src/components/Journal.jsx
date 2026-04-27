import { useState } from 'react';
import { Flame, Image as ImageIcon, Bold, List, Send, History, Calendar } from 'lucide-react';
import { useCloudStorage } from '../hooks/useCloudStorage';

export default function Journal() {
  const [newEntry, setNewEntry] = useState('');
  
  // Permanent memory for Streaks and Entries
  const [streak, setStreak] = useCloudStorage('life_1471_streak', 1);
  const [entries, setEntries] = useCloudStorage('life_1471_journal', [
    { 
      id: 1, 
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), 
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      content: 'System initialized. Ready to track progress.' 
    }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newEntry.trim()) return;

    // Create a new mock entry
    const now = new Date();
    const newEntryObj = {
      id: Date.now(),
      date: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      content: newEntry
    };

    setEntries([newEntryObj, ...entries]);
    setNewEntry('');
    
    // If this was a real database, we'd check if they posted yesterday and increase the streak here!
  };

  return (
    <div className="max-w-4xl mx-auto p-8 animate-in fade-in duration-500">
      
      {/* HEADER & STREAK */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-1">Daily Log</h1>
          <p className="text-slate-500 font-medium">Document your journey and maintain your momentum.</p>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white px-5 py-2 rounded-2xl shadow-md shadow-orange-200 mb-1 hover:scale-105 transition-transform cursor-default">
            <Flame size={24} className="fill-white" />
            <span className="text-xl font-black">{streak} Day Streak</span>
          </div>
          <span className="text-xs text-slate-400 font-medium">Don't break the chain!</span>
        </div>
      </div>

      {/* THE EDITOR */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden mb-12">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div className="flex space-x-2">
            <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors" title="Bold (Coming soon)">
              <Bold size={18} />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors" title="Bullet List (Coming soon)">
              <List size={18} />
            </button>
          </div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-1">
            <Calendar size={14} /> <span>Today</span>
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <textarea 
            value={newEntry}
            onChange={(e) => setNewEntry(e.target.value)}
            placeholder="What did you accomplish today? Any roadblocks?"
            className="w-full h-40 p-6 text-slate-700 resize-none outline-none placeholder:text-slate-300"
          ></textarea>
          
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <button type="button" className="flex items-center space-x-2 text-slate-500 hover:text-indigo-600 font-medium px-3 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
              <ImageIcon size={20} />
              <span>Attach Image</span>
            </button>
            
            <button 
              type="submit" 
              className="flex items-center space-x-2 bg-slate-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-slate-800 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
              disabled={!newEntry.trim()}
            >
              <span>Save Entry</span>
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>

      {/* ENTRY HISTORY */}
      <div>
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-2 mb-6">
          <History size={16} /> <span>Past Entries</span>
        </h2>
        
        <div className="space-y-6">
          {entries.map(entry => (
            <div key={entry.id} className="relative pl-8">
              {/* Timeline Line */}
              <div className="absolute left-0 top-2 bottom-[-24px] w-0.5 bg-slate-200 last:hidden"></div>
              {/* Timeline Dot */}
              <div className="absolute left-[-4.5px] top-2 w-3 h-3 rounded-full bg-slate-300 border-2 border-white"></div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-800">{entry.date}</h3>
                  <span className="text-xs font-medium text-slate-400">{entry.time}</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {entry.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}