import React from 'react';
import { 
  ArrowRight, 
  Users, 
  FileText, 
  HelpCircle, 
  GraduationCap, 
  Bookmark, 
  ChevronRight,
  TrendingUp,
  Gavel,
  Brain,
  CheckCircle2,
  BookmarkCheck,
  Download
} from 'lucide-react';
import { motion } from 'motion/react';
import { LibraryDocument } from '../types';
import { downloadLibraryDocument } from '../utils/download';

interface HomeViewProps {
  documents: LibraryDocument[];
  setView: (view: string) => void;
  setCategoryFilter: (category: string) => void;
  onReadDocument: (doc: LibraryDocument) => void;
  onToggleBookmark: (docId: string, event: React.MouseEvent) => void;
  bookmarks: string[];
}

export default function HomeView({ 
  documents, 
  setView, 
  setCategoryFilter,
  onReadDocument,
  onToggleBookmark,
  bookmarks
}: HomeViewProps) {

  const handleCategoryClick = (catName: string) => {
    setCategoryFilter(catName);
    setView('library');
  };

  const recentDocs = documents.slice(0, 4);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-10 pb-8"
    >
      {/* Welcome Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl p-6 md:p-10 hero-gradient shadow-lg text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-4 max-w-2xl relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-xl p-2 shadow-md flex items-center justify-center">
              <img 
                alt="AEEMCI Logo" 
                className="w-full h-full object-contain" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDreplXPso_kYrqgI-HxegKTcRla4KQ9M4qRVQy8-UJ1Gn_P_sxvNh5FR4gLMq69gq1CJAc7ADDOgvhydI5c0GrLqOSsuJojvRtdvJOIGohcZuc5vrjgWHzWBII4eftZ7LqAUlKKYO4gxn9lxxae7nerglGdeznyIcHOnfUm8ldxhYDLX_VPSuyODBOT0Q1oLow8xdDbp2rUk_Y2aOMAlCGXkePVLOFJgtizrCCl7LIetVMBOw5fZ43xT9ZeTD5I6JNjqFxeYW1Em0" 
              />
            </div>
            <div>
              <span className="font-sans font-bold text-[10px] tracking-wider uppercase bg-white/20 px-2 py-0.5 rounded-full">
                Plateforme Officielle
              </span>
              <h2 className="font-sans font-extrabold text-2xl md:text-3xl leading-tight mt-1">
                Excellence through Faith
              </h2>
            </div>
          </div>
          <p className="text-sm text-primary-fixed-dim max-w-lg font-medium leading-relaxed">
            Accédez à vos ressources académiques et spirituelles en un seul endroit. La bibliothèque numérique dédiée aux étudiants de l'Université Peleforo Gon Coulibaly.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setView('library')}
              className="bg-white text-primary font-bold text-xs px-6 py-3 rounded-full flex items-center gap-2 hover:bg-primary-fixed hover:-translate-y-0.5 cursor-pointer shadow-md active:scale-95 transition-all"
            >
              <span>Commencer à lire</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Decorative background visual overlay */}
        <div className="absolute right-0 bottom-0 top-0 opacity-10 pointer-events-none w-1/2">
          <svg className="w-full h-full" viewBox="0 0 100 100" fill="currentColor">
            <circle cx="90" cy="50" r="30" />
            <circle cx="60" cy="80" r="15" />
          </svg>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-sans font-extrabold text-lg md:text-xl text-on-surface">
            En bref
          </h3>
          <span className="text-primary font-bold text-xs flex items-center gap-1.5 bg-primary/5 px-2.5 py-1 rounded-full">
            <span>Direct</span>
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <Users className="text-primary w-5 h-5 mb-2" />
            <span className="font-sans font-extrabold text-xl md:text-2xl text-on-surface">1.2k</span>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Étudiants</span>
          </div>

          <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <FileText className="text-primary w-5 h-5 mb-2" />
            <span className="font-sans font-extrabold text-xl md:text-2xl text-on-surface">{documents.length}+</span>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Documents</span>
          </div>

          <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <HelpCircle className="text-primary w-5 h-5 mb-2" />
            <span className="font-sans font-extrabold text-xl md:text-2xl text-on-surface">85</span>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Quiz Actifs</span>
          </div>

          <div className="glass-card p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <GraduationCap className="text-primary w-5 h-5 mb-2" />
            <span className="font-sans font-extrabold text-xl md:text-2xl text-on-surface">320</span>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Diplômés</span>
          </div>
        </div>
      </section>

      {/* Main Categories */}
      <section className="space-y-4">
        <h3 className="font-sans font-extrabold text-lg md:text-xl text-on-surface">
          Catégories
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Economie */}
          <div 
            onClick={() => handleCategoryClick('eco')}
            className="group relative h-44 rounded-xl overflow-hidden cursor-pointer shadow-sm border border-outline-variant/10"
          >
            <img 
              alt="Économie" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa8YrCozjUktXXHftIV7NXk9dzBR-3Bp6Nlxzh82hJJ0qJ6trNKoc29R9xgF8753CyLDjCQiTahzlt9AI2qtNwC8vn7ZsWAJ0vYrKzZJaVMGJiSMuovyz_M4Wh4PIteZKw12qY3XxwBX856Eb6lO9OYtsqdc3t4hwNkzl0e5AQln7HjedNSSaTaz3GQAojh7YOnsVVnDp17_JogN6x7jJii_IGVUXf7-1xW-l9JSsPEIUAmWUIJWKP0VFRM8jnF6Goo2ertWy7HKk"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 flex flex-col justify-end">
              <div className="flex items-center gap-1.5 text-primary-fixed-dim font-bold text-xs mb-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#89f9ab]" />
                <span>SECTION ACADÉMIQUE</span>
              </div>
              <h4 className="font-sans font-extrabold text-base text-white">Économie</h4>
              <p className="text-[11px] text-white/85 font-medium">Gestion, Finance & Statistique</p>
            </div>
          </div>

          {/* Droit */}
          <div 
            onClick={() => handleCategoryClick('droit')}
            className="group relative h-44 rounded-xl overflow-hidden cursor-pointer shadow-sm border border-outline-variant/10"
          >
            <img 
              alt="Droit" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmdI6CM6KscuTWgW-zsYM7jbo5tKj7vlItLVzdbD7vpqbjfSzHZOusj7bbvbVMWqYeiwGGxUdNA_AXlfika1LuQZTY0RYOZJclITs3uBoRgUwt8vxYr5LYLR6mKTGVwpUA3pJiecfCvGvic6zsX20hWbD5nMkxy_hhmhIv93MQHhMFKJQFpOSW7KmTpBzzEcwEYjzeYNswjYePszTp7fboM-WNdeF5PKCez1QuOySC4BDOm8GEiBa-kWwl42G2vRTNKW5Y1gYQ-uQ"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 flex flex-col justify-end">
              <div className="flex items-center gap-1.5 text-[#89f9ab] font-bold text-xs mb-1">
                <Gavel className="w-3.5 h-3.5 text-[#89f9ab]" />
                <span>SECTION ACADÉMIQUE</span>
              </div>
              <h4 className="font-sans font-extrabold text-base text-white">Droit</h4>
              <p className="text-[11px] text-white/85 font-medium">Constitutionnel, Civil & Public</p>
            </div>
          </div>

          {/* Philosophie / Spiritualité */}
          <div 
            onClick={() => handleCategoryClick('philo')}
            className="group relative h-44 rounded-xl overflow-hidden cursor-pointer shadow-sm border border-outline-variant/10"
          >
            <img 
              alt="Philosophie" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJdDWBikpCLWYrNQiSbu1gsUdCbQ4p4F_dGQC8D-NccSemsyEDLg_wXpjhDWfvUTKJr0aDVgzb52GV1L0-0M1c-rLXp_UYmzVrPa1LZ9gB09sfp4I86r-HNqxqsd7eRWB7ZIplTGABY2MsflTvVr3BGusiPiunr99sj4dDu12W-3ZfuS15l5OLb6n1ROVzrdetYlOqXJ8ZrSHcpoLi-cuH_UMuruRjsMggffg_awf59NipjrqixOJctDAm8mWHTZ4sdmJq4m_Y0KQ"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 flex flex-col justify-end">
              <div className="flex items-center gap-1.5 text-[#89f9ab] font-bold text-xs mb-1">
                <Brain className="w-3.5 h-3.5 text-[#89f9ab]" />
                <span>CULTURE & RÉFLEXION</span>
              </div>
              <h4 className="font-sans font-extrabold text-base text-white">Philosophie</h4>
              <p className="text-[11px] text-white/85 font-medium">Métaphysique & Éthique</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Documents */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-sans font-extrabold text-lg md:text-xl text-on-surface">
            Nouveautés
          </h3>
          <button 
            onClick={() => {
              setCategoryFilter('all');
              setView('library');
            }}
            className="text-primary hover:text-primary-container font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span>Voir tout</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontal Scroll List */}
        <div className="flex overflow-x-auto pb-4 gap-4 scroll-hide">
          {recentDocs.length === 0 ? (
            <div className="w-full text-center py-8 text-on-surface-variant font-medium">
              Aucun document disponible pour le moment.
            </div>
          ) : (
            recentDocs.map((doc) => {
              const isBookmarked = bookmarks.includes(doc.id);
              return (
                <div 
                  key={doc.id}
                  className="flex-none w-64 glass-card rounded-xl overflow-hidden shadow-sm border border-outline-variant/20 flex flex-col justify-between group relative"
                >
                  <div className="h-40 overflow-hidden relative bg-surface-container flex items-center justify-center">
                    {doc.imageUrl ? (
                      <img 
                        alt={doc.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        src={doc.imageUrl}
                      />
                    ) : (
                      <div className="flex flex-col items-center text-primary-container/30 px-4">
                        <FileText className="w-12 h-12" />
                      </div>
                    )}
                    
                    {/* Badge Category overlay */}
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm shadow-sm text-primary px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider">
                      {doc.category === 'eco' ? 'Économie' : doc.category === 'droit' ? 'Droit' : doc.category === 'philo' ? 'Philo' : doc.category === 'is' ? 'Islamique' : 'Général'}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start gap-2">
                        <h5 className="font-sans font-extrabold text-sm text-on-surface leading-tight line-clamp-1 flex-1" title={doc.title}>
                          {doc.title}
                        </h5>
                        <button
                          onClick={(e) => onToggleBookmark(doc.id, e)}
                          className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                          aria-label="Mettre en favori"
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-4 h-4 text-primary shrink-0" />
                          ) : (
                            <Bookmark className="w-4 h-4 shrink-0" />
                          )}
                        </button>
                      </div>
                      <p className="text-[11px] font-bold text-on-surface-variant leading-none">
                        {doc.author || 'Auteur non précisé'} • {doc.year || '2024'}
                      </p>
                    </div>

                    <div className="space-y-2 pt-1 border-t border-outline-variant/10">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-secondary-container rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full transition-all duration-500" 
                            style={{ width: `${doc.progress}%` }}
                          />
                        </div>
                        <span className="font-mono text-[10px] font-black text-primary leading-none">
                          {doc.progress > 0 ? `${doc.progress}%` : 'Nouveau'}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => onReadDocument(doc)}
                          className="flex-1 py-1.5 block text-center bg-primary/5 hover:bg-primary/10 text-primary hover:text-primary-container font-extrabold text-[11px] rounded-lg cursor-pointer transition-all active:scale-[0.98]"
                        >
                          Lire
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadLibraryDocument(doc.title, doc.author || 'Enseignant', doc.category, doc.level, doc.year);
                          }}
                          className="px-2.5 py-1.5 bg-secondary-container hover:bg-secondary-container-high text-on-secondary-container rounded-lg cursor-pointer transition-all active:scale-[0.98] flex items-center justify-center gap-1"
                          title="Télécharger directement la fiche"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-bold">Fiche</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </motion.div>
  );
}
