import { 
  Home, 
  FolderOpen, 
  HelpCircle, 
  User, 
  Settings, 
  PlusCircle, 
  LayoutDashboard, 
  Users, 
  HeartHandshake, 
  Award, 
  LogOut,
  Sparkles
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  isAdmin: boolean;
  points: number;
}

export default function Sidebar({ currentView, setView, isAdmin, points }: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col w-72 h-[calc(100vh-64px)] bg-white p-6 border-r border-outline-variant/30 overflow-y-auto shrink-0 space-y-8 select-none">
      {/* Profil Header */}
      <div className="bg-background/50 p-4 rounded-xl border border-outline-variant/20 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <img
            alt="Profile Avatar"
            className="w-12 h-12 rounded-xl object-cover border-2 border-primary/20"
            src={
              isAdmin
                ? "https://lh3.googleusercontent.com/aida-public/AB6AXuALHERwOyO1ihD-HEqKIivjzjTUoVrCupYnIvoXqTmk1xrrZzV5GsQhbbwWGypSb2hcYkaig5UA5nawSG-poniPAd-r-AeyrDlbeht-EqnBJjWjl_tzieDyLlPezdCQKoCIgU8BD8E0crEDzGQjNIHnupBg4KDd42CGixwI4P-SddEjxF8BOnJRp9gnJNOy-Z7ZkU2-FAcyN2evDc2V1NL66nlsEkouceBKqi5buWVo5-mrpEUeL4sPSAI94JPy_2t9IUKTMToLLQs"
                : "https://lh3.googleusercontent.com/aida-public/AB6AXuBM2IWZQ04knWMJJPuIsGh__hVQerSgaMSCYPTzxu8U_pEJEEFvE0wiCeOIrpMhPPKJ835cTf3EiaMUb_emr7IVuHU1aQqGYSPZ2_KC_A7Asnhjq1KgeHwFASbP_cLmJwt69H1l-c0pmp_xzcHhhBaJg64BgCdDBovEW7sp6_cJFFid0eA4KXnXwune1Ov33JrmCEP5uqx_hPOUPOzkVpsTd9U57bDDT4YClSoM3nbk5bvWFS91QZAwPDpxMxI3zYz5s6l1Zmv55X0"
            }
          />
          <div>
            <h3 className="font-sans font-bold text-sm text-on-surface leading-tight">
              {isAdmin ? 'Admin Principal' : 'Étudiant PGC'}
            </h3>
            <p className="text-[11px] text-on-surface-variant font-medium">
              Université PGC
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-outline-variant/30 text-xs">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
            {isAdmin ? 'Administrateur' : 'Membre Actif'}
          </span>
          {!isAdmin && (
            <span className="font-mono font-bold text-primary flex items-center gap-0.5">
              <Sparkles className="w-3 h-3 text-yellow-600 animate-pulse" /> {points} XP
            </span>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5 flex flex-col justify-between">
        <div className="space-y-1.5">
          <p className="text-[10px] font-extrabold text-on-surface-variant/60 uppercase tracking-widest px-3 mb-2">
            Navigation
          </p>

          <button
            onClick={() => setView('home')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              currentView === 'home'
                ? 'bg-primary text-white shadow-md'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Accueil</span>
          </button>

          <button
            onClick={() => setView('library')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              currentView === 'library'
                ? 'bg-primary text-white shadow-md'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <FolderOpen className="w-4 h-4" />
            <span>Bibliothèque</span>
          </button>

          <button
            onClick={() => setView('quiz')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              currentView === 'quiz'
                ? 'bg-primary text-white shadow-md'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Séance de Quiz</span>
          </button>

          <button
            onClick={() => setView('upload')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              currentView === 'upload'
                ? 'bg-primary text-white shadow-md'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Déposer un document</span>
          </button>

          {isAdmin && (
            <button
              onClick={() => setView('admin')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                currentView === 'admin'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard Admin</span>
            </button>
          )}

          <p className="text-[10px] font-extrabold text-on-surface-variant/60 uppercase tracking-widest px-3 pt-6 mb-2">
            Communauté
          </p>

          <button
            onClick={() => setView('profile')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              currentView === 'profile'
                ? 'bg-primary text-white shadow-md'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Mon Profil & Documents</span>
          </button>

          <button
            onClick={() => setView('support')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              currentView === 'support'
                ? 'bg-primary text-white shadow-md'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            <span>Faire un Don / Soutenir</span>
          </button>

          <div
            onClick={() => alert("Fonctionnalité communautaire bientôt disponible !")}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold text-on-surface-variant hover:bg-surface-container cursor-pointer transition-all duration-200"
          >
            <Users className="w-4 h-4" />
            <span>Membres & Cercles</span>
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant/30 space-y-1.5">
          <div
            onClick={() => alert("Paramètres mis à jour !")}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold text-on-surface-variant hover:bg-surface-container cursor-pointer transition-all duration-200"
          >
            <Settings className="w-4 h-4" />
            <span>Paramètres</span>
          </div>

          <button
            onClick={() => alert("Vous êtes déconnecté pour l'instant.")}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold text-error hover:bg-error-container/20 cursor-pointer transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
