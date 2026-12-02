import { BookOpen, Search, Bell, Sparkles } from 'lucide-react';

interface HeaderProps {
  isAdmin: boolean;
  setIsAdmin: (admin: boolean) => void;
  onSearchClick: () => void;
  points: number;
}

export default function Header({ isAdmin, setIsAdmin, onSearchClick, points }: HeaderProps) {
  return (
    <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-3 bg-white/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm">
      <div className="flex items-center gap-3">
        <BookOpen className="text-primary w-8 h-8 md:w-9 md:h-9" />
        <div>
          <h1 className="font-sans font-extrabold text-xl md:text-2xl text-primary tracking-tight">
            AEEMCI EDP
          </h1>
          <p className="text-[10px] text-on-surface-variant leading-none font-bold hidden md:block">
            Université Peleforo Gon Coulibaly
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Toggle Admin / Student Simulation - Super interactif */}
        <button
          onClick={() => setIsAdmin(!isAdmin)}
          className={`px-3 py-1 text-xs font-semibold rounded-full border transition-all active:scale-95 duration-200 cursor-pointer flex items-center gap-1 ${
            isAdmin
              ? 'bg-primary-container text-on-primary-container border-primary-container'
              : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant border-outline-variant/30'
          }`}
          title="Cliquez pour basculer entre étudiant et administrateur"
        >
          <Sparkles className="w-3 h-3" />
          <span>{isAdmin ? 'Vue: Admin' : 'Vue: Étudiant'}</span>
        </button>

        {/* XP Point pill on Student view */}
        {!isAdmin && (
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-surface-container-low rounded-full border border-outline-variant/20">
            <span className="text-yellow-600 font-extrabold text-xs">★</span>
            <span className="font-mono text-xs font-bold text-on-surface">
              {points.toLocaleString()} XP
            </span>
          </div>
        )}

        {/* Action icons */}
        <button
          onClick={onSearchClick}
          className="p-2 rounded-full hover:bg-primary/10 transition-colors active:scale-95 duration-200 cursor-pointer"
          aria-label="Rechercher"
        >
          <Search className="w-5 h-5 text-on-surface-variant" />
        </button>

        <button className="p-2 rounded-full hover:bg-primary/10 transition-colors active:scale-95 duration-200 relative cursor-pointer" aria-label="Notifications">
          <Bell className="w-5 h-5 text-on-surface-variant" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full"></span>
        </button>

        {/* User Profile Avatar with dynamic link */}
        <img
          alt="Avatar"
          className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-primary/20 object-cover shadow-sm cursor-pointer"
          src={
            isAdmin
              ? "https://lh3.googleusercontent.com/aida-public/AB6AXuALHERwOyO1ihD-HEqKIivjzjTUoVrCupYnIvoXqTmk1xrrZzV5GsQhbbwWGypSb2hcYkaig5UA5nawSG-poniPAd-r-AeyrDlbeht-EqnBJjWjl_tzieDyLlPezdCQKoCIgU8BD8E0crEDzGQjNIHnupBg4KDd42CGixwI4P-SddEjxF8BOnJRp9gnJNOy-Z7ZkU2-FAcyN2evDc2V1NL66nlsEkouceBKqi5buWVo5-mrpEUeL4sPSAI94JPy_2t9IUKTMToLLQs"
              : "https://lh3.googleusercontent.com/aida-public/AB6AXuBM2IWZQ04knWMJJPuIsGh__hVQerSgaMSCYPTzxu8U_pEJEEFvE0wiCeOIrpMhPPKJ835cTf3EiaMUb_emr7IVuHU1aQqGYSPZ2_KC_A7Asnhjq1KgeHwFASbP_cLmJwt69H1l-c0pmp_xzcHhhBaJg64BgCdDBovEW7sp6_cJFFid0eA4KXnXwune1Ov33JrmCEP5uqx_hPOUPOzkVpsTd9U57bDDT4YClSoM3nbk5bvWFS91QZAwPDpxMxI3zYz5s6l1Zmv55X0"
          }
        />
      </div>
    </header>
  );
}
