import { useState } from 'react';
import { 
  User, 
  FileCheck, 
  FileClock, 
  Sparkles, 
  BookOpen, 
  Award,
  Trophy,
  Activity,
  Heart
} from 'lucide-react';
import { motion } from 'motion/react';
import { LibraryDocument, Badge } from '../types';

interface ProfileViewProps {
  documents: LibraryDocument[];
  bookmarks: string[];
  points: number;
}

export default function ProfileView({ documents, bookmarks, points }: ProfileViewProps) {
  // Filter documents submitted by this student (simulate self-submitted)
  const mySubmits = documents.filter(d => d.submitter === 'Moi' || d.submitter === 'Étudiant PGC');
  const myValidated = mySubmits.filter(d => d.approved);
  const myPending = mySubmits.filter(d => !d.approved);

  const formatPoints = (p: number) => p.toLocaleString();

  // Static badges detail
  const profileBadges: Badge[] = [
    { id: 'b1', name: 'Sage Débutant', icon: '🎓', unlocked: points >= 150, description: 'Commencez vos révisions de cours' },
    { id: 'b2', name: 'Savant Assidu', icon: '🎖️', unlocked: true, description: 'Gagnez au moins un combo x3 correct' },
    { id: 'b3', name: 'Esprit Brillant', icon: '✨', unlocked: points >= 1000, description: 'Dépassez la barre des 1,000 points d\'XP' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 pb-12"
    >
      {/* Profil Header Card */}
      <section className="glass-card p-6 rounded-2xl relative overflow-hidden flex flex-col sm:flex-row items-center gap-6">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Trophy className="w-40 h-40" />
        </div>
        <img
          alt="Student Master Avatar"
          className="w-20 h-20 rounded-2xl border-4 border-primary/20 object-cover shadow-md"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBM2IWZQ04knWMJJPuIsGh__hVQerSgaMSCYPTzxu8U_pEJEEFvE0wiCeOIrpMhPPKJ835cTf3EiaMUb_emr7IVuHU1aQqGYSPZ2_KC_A7Asnhjq1KgeHwFASbP_cLmJwt69H1l-c0pmp_xzcHhhBaJg64BgCdDBovEW7sp6_cJFFid0eA4KXnXwune1Ov33JrmCEP5uqx_hPOUPOzkVpsTd9U57bDDT4YClSoM3nbk5bvWFS91QZAwPDpxMxI3zYz5s6l1Zmv55X0"
        />
        <div className="space-y-3 flex-1 text-center sm:text-left">
          <div>
            <h2 className="font-sans font-extrabold text-xl text-on-surface">Étudiant AEEMCI</h2>
            <p className="text-xs text-on-surface-variant font-bold">
              Inscrit en L2 Sciences Éco • Université Peleforo Gon Coulibaly, Korhogo
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="px-3 py-1 bg-primary/15 text-primary rounded-full text-[10px] font-black uppercase tracking-wider">
              Niveau Bronze IV
            </span>
            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-yellow-600 text-yellow-600" /> {formatPoints(points)} XP Accumulés
            </span>
          </div>
        </div>
      </section>

      {/* Stats Breakdown */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-outline-variant/20 p-5 rounded-xl text-center shadow-sm">
          <BookOpen className="w-5 h-5 text-primary mx-auto mb-1" />
          <span className="text-[10px] font-black uppercase tracking-wider text-on-surface-variant">Documents Favoris</span>
          <p className="font-mono text-2xl font-black text-on-surface mt-1">{bookmarks.length}</p>
        </div>
        <div className="bg-white border border-outline-variant/20 p-5 rounded-xl text-center shadow-sm border-l-4 border-l-primary">
          <FileCheck className="w-5 h-5 text-primary mx-auto mb-1" />
          <span className="text-[10px] font-black uppercase tracking-wider text-on-surface-variant">Partages validés</span>
          <p className="font-mono text-2xl font-black text-primary mt-1">{myValidated.length}</p>
        </div>
        <div className="bg-white border border-outline-variant/20 p-5 rounded-xl text-center shadow-sm">
          <FileClock className="w-5 h-5 text-primary mx-auto mb-1" />
          <span className="text-[10px] font-black uppercase tracking-wider text-on-surface-variant">Partages en attente</span>
          <p className="font-mono text-2xl font-black text-on-surface-variant mt-1">{myPending.length}</p>
        </div>
      </section>

      {/* My Shared Submissions */}
      <section className="space-y-4">
        <h3 className="font-sans font-extrabold text-sm text-on-surface">
          Vos contributions à la bibliothèque communale
        </h3>
        
        {mySubmits.length === 0 ? (
          <div className="p-8 text-center text-xs text-on-surface-variant font-medium border border-dashed border-outline-variant/60 rounded-xl">
            Vous n'avez pas encore téléversé ou partagé de cours. Contribuez dès maintenant !
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mySubmits.map((doc) => (
              <div 
                key={doc.id}
                className="p-4 bg-white border border-outline-variant/20 rounded-xl flex items-center justify-between shadow-sm relative overflow-hidden"
              >
                <div className="space-y-1 min-w-0 pr-4">
                  <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                    doc.approved 
                      ? 'bg-primary/10 text-primary' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {doc.approved ? 'Validé' : 'En examen'}
                  </span>
                  <h4 className="font-sans font-bold text-xs text-on-surface truncate mt-1">
                    {doc.title}
                  </h4>
                  <p className="text-[10px] text-on-surface-variant font-medium leading-none">
                    Catégorie : {doc.category === 'eco' ? 'Économie' : 'Droit'} • Code {doc.level}
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold text-on-surface-variant bg-surface-container px-2 py-1 rounded shrink-0">
                  {doc.fileSize || '1.8 MB'}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Badges details inside profile view */}
      <section className="space-y-4 pt-4 border-t border-outline-variant/10">
        <h4 className="font-sans font-extrabold text-[11px] text-on-surface-variant uppercase tracking-widest px-1">
          Votre Panthéon des Badges ({profileBadges.filter(b => b.unlocked).length}/3)
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {profileBadges.map((b) => (
            <div
              key={b.id}
              className={`p-5 rounded-2xl border flex flex-col items-center text-center space-y-3 transition-all ${
                b.unlocked 
                  ? 'border-primary/30 bg-primary/5 shadow-inner' 
                  : 'grayscale opacity-35 border-outline-variant/20 bg-background/50'
              }`}
            >
              <span className="text-4xl" role="img" aria-label={b.name}>{b.icon}</span>
              <div>
                <h5 className="font-sans font-extrabold text-sm text-on-surface leading-tight">
                  {b.name}
                </h5>
                <p className="text-xs text-on-surface-variant mt-1 leading-normal">
                  {b.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
