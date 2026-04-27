import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Clock, CheckSquare, BookOpen, UserCircle, Settings, Bell } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import TimerSuite from './components/Timer';
import Tasks from './components/Tasks';
import Journal from './components/Journal';

// --- Premium Animation Settings ---
const pageVariants = {
  initial: { opacity: 0, y: 10, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -10, filter: 'blur(4px)' }
};

const pageTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 20,
};

// Wrapper component to apply animations to every page
function AnimatedPage({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
      className="h-full w-full"
    >
      {children}
    </motion.div>
  );
}

// --- Navigation Link Component ---
function NavLink({ to, icon: Icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`group flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 relative overflow-hidden ${
        isActive 
          ? 'bg-slate-900 text-white shadow-md shadow-slate-900/20' 
          : 'text-slate-500 hover:bg-white/60 hover:text-slate-900'
      }`}
    >
      {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-r-full"></div>}
      <Icon size={20} className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
      <span className="font-semibold tracking-wide text-sm">{label}</span>
    </Link>
  );
}

// --- Main Content Router ---
// We must separate this so we can use the `useLocation` hook inside the Router
function RouteAnimator() {
  const location = useLocation();
  
  return (
    // mode="wait" ensures the current page fades out completely before the next one fades in
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AnimatedPage><TimerSuite /></AnimatedPage>} />
        <Route path="/tasks" element={<AnimatedPage><Tasks /></AnimatedPage>} />
        <Route path="/journal" element={<AnimatedPage><Journal /></AnimatedPage>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden text-slate-800 p-4 gap-4">
        
        {/* --- Floating Glass Sidebar --- */}
        <aside className="w-72 glass-panel rounded-3xl flex flex-col shadow-xl shadow-slate-200/50 z-20">
          <div className="p-8 pb-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <span className="text-white font-bold font-mono text-sm">14</span>
              </div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                Life-of-1471
              </h1>
            </div>
            <p className="text-xs font-medium text-slate-400 pl-11">Operating System</p>
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-8">
            <NavLink to="/" icon={Clock} label="Focus Timer" />
            <NavLink to="/tasks" icon={CheckSquare} label="Tasks & Progress" />
            <NavLink to="/journal" icon={BookOpen} label="Journal Core" />
          </nav>

          <div className="p-4 mt-auto">
            <div className="flex items-center justify-between p-4 bg-white/50 rounded-2xl border border-white/60 hover:bg-white/80 transition-colors cursor-pointer">
              <div className="flex items-center space-x-3">
                <UserCircle size={32} className="text-slate-400" />
                <div>
                  <p className="text-sm font-bold text-slate-700">Subject 1471</p>
                  <p className="text-xs text-emerald-500 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Online
                  </p>
                </div>
              </div>
              <Settings size={18} className="text-slate-400 hover:text-slate-700 transition-colors" />
            </div>
          </div>
        </aside>

        {/* --- Main Content Area --- */}
        <main className="flex-1 flex flex-col h-full relative z-10">
          <header className="h-20 flex items-center justify-end px-8 absolute top-0 right-0 left-0 z-20 pointer-events-none">
            <div className="flex items-center gap-4 pointer-events-auto">
              <button className="p-2.5 bg-white/50 backdrop-blur-md border border-white/60 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-white shadow-sm transition-all relative">
                <div className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></div>
                <Bell size={20} />
              </button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto rounded-3xl glass-panel shadow-xl shadow-slate-200/50 mt-0 pt-6">
            <RouteAnimator />
          </div>
        </main>

      </div>
    </BrowserRouter>
  );
}