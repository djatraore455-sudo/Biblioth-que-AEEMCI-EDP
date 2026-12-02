import { useState } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  BookOpen, 
  CheckCircle2, 
  ShieldAlert,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LibraryDocument } from '../types';
import { downloadLibraryDocument } from '../utils/download';

interface ReaderModalProps {
  document: LibraryDocument | null;
  onClose: (finalProgress: number, bonusXP: number) => void;
}

export default function ReaderModal({ document, onClose }: ReaderModalProps) {
  if (!document) return null;

  const [page, setPage] = useState(1);
  const totalPages = 8;
  const [bonusXP, setBonusXP] = useState(0);

  const calculatedProgress = Math.min(100, Math.floor((page / totalPages) * 100));

  const nextPage = () => {
    if (page < totalPages) {
      setPage(page + 1);
      setBonusXP(bonusXP + 25);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleFinishReading = () => {
    onClose(calculatedProgress, bonusXP);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-md p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl bg-[#f8faf9] rounded-2xl shadow-xl overflow-hidden flex flex-col h-[85vh]"
      >
        {/* Modal Header */}
        <div className="p-4 bg-primary text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[#89f9ab]" />
            <div className="min-w-0">
              <h3 className="font-sans font-extrabold text-xs truncate max-w-md">
                Liseuse Académique: {document.title}
              </h3>
              <p className="text-[10px] text-primary-fixed-dim font-bold">
                Auteur: {document.author} • Niveau: {document.level}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => downloadLibraryDocument(document.title, document.author || 'Enseignant', document.category, document.level, document.year)}
              className="p-2 rounded-xl hover:bg-white/10 text-[#89f9ab] hover:text-white cursor-pointer transition-colors flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider bg-white/5 border border-white/10 shadow-sm"
              title="Télécharger directement la fiche"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Fiche d'étude</span>
            </button>
            <button 
              onClick={handleFinishReading}
              className="p-1.5 rounded-full hover:bg-white/10 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body / Paper Simulation */}
        <div className="flex-1 p-6 overflow-y-auto bg-white flex flex-col items-center justify-center relative select-none">
          <div className="w-full max-w-lg aspect-[3/4] bg-[#faf8f5] rounded-xl border border-outline-variant/30 shadow-inner p-6 flex flex-col justify-between relative overflow-hidden">
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-3 pointer-events-none text-primary font-black text-6xl rotate-45 select-none">
              AEEMCI
            </div>

            {/* Simulated text patterns depending on pages */}
            <div className="space-y-4 z-10">
              <div className="flex justify-between items-center text-[10px] font-black text-primary/50 tracking-widest border-b border-primary/10 pb-1 uppercase">
                <span>Ressources d'études UPGC Korhogo</span>
                <span>Page {page} / {totalPages}</span>
              </div>

              {page === 1 && (
                <div className="space-y-4 pt-4">
                  <h4 className="font-sans font-extrabold text-[#006a37] text-lg text-center leading-snug">
                    {document.title}
                  </h4>
                  <p className="text-xs text-on-surface-variant font-bold text-center">
                    Document de recherche et guide d'études validé par le Conseil de l'AEEMCI.
                  </p>
                  <div className="h-0.5 w-12 bg-primary mx-auto" />
                  <p className="text-xs text-on-surface-variant font-medium leading-relaxed italic text-center text-outline">
                    "La quête du savoir est une obligation pour chaque étudiant."
                  </p>
                </div>
              )}

              {page > 1 && (
                <div className="space-y-3">
                  <h5 className="font-sans font-bold text-xs text-[#006a37] uppercase tracking-wider">
                    Section {page - 1} - Éléments fondamentaux
                  </h5>
                  <p className="text-xs text-on-surface-variant leading-relaxed font-medium">
                    L'acquisition et l'exposition des notions primaires exigent des méthodologies claires. Cette section synthétise l'ensemble des thèses et des théorèmes enseignés en cours à l'Université Peleforo Gon Coulibaly.
                  </p>
                  <div className="p-3 bg-primary/5 rounded-lg border border-primary/10 text-[11px] text-primary font-bold">
                    Note importante : Relisez attentivement ce paragraphe avant de vous lancer dans les quiz interactifs liés à cette thématique.
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed font-mono">
                    Compilations analytiques: L2/S4/V.3.1
                  </p>
                </div>
              )}
            </div>

            {/* Page Footer stamp */}
            <div className="flex justify-between items-center text-[10px] font-bold text-on-surface-variant/40 mt-4 border-t border-outline-variant/15 pt-2">
              <span>Section Académique</span>
              <span>AEEMCI - Excellence through Faith</span>
            </div>
          </div>
        </div>

        {/* Reader Action Controls */}
        <div className="p-4 bg-[#eceeed] border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={prevPage}
              disabled={page === 1}
              className="p-2 bg-white hover:bg-surface-container rounded-lg border border-outline-variant/30 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed select-none transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-on-surface" />
            </button>
            <span className="text-xs font-bold text-on-surface min-w-[70px] text-center">
              Page {page} / {totalPages}
            </span>
            <button
              onClick={nextPage}
              disabled={page === totalPages}
              className="p-2 bg-white hover:bg-surface-container rounded-lg border border-outline-variant/30 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed select-none transition-all"
            >
              <ChevronRight className="w-5 h-5 text-on-surface" />
            </button>
          </div>

          {/* Bonus HUD feedback */}
          <AnimatePresence>
            {bonusXP > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm animate-bounce"
              >
                <Sparkles className="w-3.5 h-3.5 fill-yellow-600 text-yellow-600 animate-pulse" />
                <span>Bonus: +{bonusXP} XP</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Close / Return button */}
          <button
            onClick={handleFinishReading}
            className="px-5 py-2.5 bg-primary hover:bg-primary-container text-white rounded-xl text-xs font-bold shadow cursor-pointer select-none border-none flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Fermer & Enregistrer ({calculatedProgress}%)</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
