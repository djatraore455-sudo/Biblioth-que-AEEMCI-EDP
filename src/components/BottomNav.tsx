import { Home, FolderOpen, HelpCircle, User, ShieldAlert, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { ViewType } from '../types';

interface BottomNavProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  isAdmin: boolean;
}

export default function BottomNav({ currentView, setView, isAdmin }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe bg-white/80 backdrop-blur-xl border-t border-outline-variant/20 shadow-lg md:hidden">
      <button
        onClick={() => setView('home')}
        className="flex flex-col items-center justify-center relative py-1 px-3 cursor-pointer"
      >
        {currentView === 'home' && (
          <motion.div
            layoutId="active-indicator"
            className="absolute inset-0 bg-primary/10 rounded-full -z-10"
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          />
        )}
        <Home className={`w-5 h-5 ${currentView === 'home' ? 'text-primary' : 'text-on-surface-variant'}`} />
        <span className={`text-[10px] font-bold mt-0.5 ${currentView === 'home' ? 'text-primary' : 'text-on-surface-variant'}`}>
          Accueil
        </span>
      </button>

      <button
        onClick={() => setView('library')}
        className="flex flex-col items-center justify-center relative py-1 px-3 cursor-pointer"
      >
        {currentView === 'library' && (
          <motion.div
            layoutId="active-indicator"
            className="absolute inset-0 bg-primary/10 rounded-full -z-10"
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          />
        )}
        <FolderOpen className={`w-5 h-5 ${currentView === 'library' ? 'text-primary' : 'text-on-surface-variant'}`} />
        <span className={`text-[10px] font-bold mt-0.5 ${currentView === 'library' ? 'text-primary' : 'text-on-surface-variant'}`}>
          Biblio
        </span>
      </button>

      <button
        onClick={() => setView('quiz')}
        className="flex flex-col items-center justify-center relative py-1 px-3 cursor-pointer"
      >
        {currentView === 'quiz' && (
          <motion.div
            layoutId="active-indicator"
            className="absolute inset-0 bg-primary/10 rounded-full -z-10"
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          />
        )}
        <HelpCircle className={`w-5 h-5 ${currentView === 'quiz' ? 'text-primary' : 'text-on-surface-variant'}`} />
        <span className={`text-[10px] font-bold mt-0.5 ${currentView === 'quiz' ? 'text-primary' : 'text-on-surface-variant'}`}>
          Quiz
        </span>
      </button>

      {isAdmin && (
        <button
          onClick={() => setView('admin')}
          className="flex flex-col items-center justify-center relative py-1 px-3 cursor-pointer"
        >
          {currentView === 'admin' && (
            <motion.div
              layoutId="active-indicator"
              className="absolute inset-0 bg-primary/10 rounded-full -z-10"
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            />
          )}
          <ShieldAlert className={`w-5 h-5 ${currentView === 'admin' ? 'text-primary' : 'text-on-surface-variant'}`} />
          <span className={`text-[10px] font-bold mt-0.5 ${currentView === 'admin' ? 'text-primary' : 'text-on-surface-variant'}`}>
            Admin
          </span>
        </button>
      )}

      <button
        onClick={() => setView('support')}
        className="flex flex-col items-center justify-center relative py-1 px-3 cursor-pointer"
      >
        {currentView === 'support' && (
          <motion.div
            layoutId="active-indicator"
            className="absolute inset-0 bg-primary/10 rounded-full -z-10"
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          />
        )}
        <HeartHandshake className={`w-5 h-5 ${currentView === 'support' ? 'text-primary' : 'text-on-surface-variant'}`} />
        <span className={`text-[10px] font-bold mt-0.5 ${currentView === 'support' ? 'text-primary' : 'text-on-surface-variant'}`}>
          Soutenir
        </span>
      </button>

      <button
        onClick={() => setView('profile')}
        className="flex flex-col items-center justify-center relative py-1 px-3 cursor-pointer"
      >
        {currentView === 'profile' && (
          <motion.div
            layoutId="active-indicator"
            className="absolute inset-0 bg-primary/10 rounded-full -z-10"
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          />
        )}
        <User className={`w-5 h-5 ${currentView === 'profile' ? 'text-primary' : 'text-on-surface-variant'}`} />
        <span className={`text-[10px] font-bold mt-0.5 ${currentView === 'profile' ? 'text-primary' : 'text-on-surface-variant'}`}>
          Profil
        </span>
      </button>
    </nav>
  );
}
