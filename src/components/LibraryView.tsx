import React, { useState } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  TrendingUp, 
  Gavel, 
  Brain, 
  BookOpen, 
  Sparkles, 
  Rocket, 
  Store, 
  BookMarked,
  X,
  FileText,
  Bookmark,
  BookmarkCheck,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LibraryDocument } from '../types';
import { downloadLibraryDocument } from '../utils/download';

interface LibraryViewProps {
  documents: LibraryDocument[];
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  onReadDocument: (doc: LibraryDocument) => void;
  onToggleBookmark: (docId: string, event: React.MouseEvent) => void;
  bookmarks: string[];
}

export default function LibraryView({
  documents,
  categoryFilter,
  setCategoryFilter,
  onReadDocument,
  onToggleBookmark,
  bookmarks
}: LibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Filtern logic
  const filteredDocs = documents.filter((doc) => {
    const matchesCategory = categoryFilter === 'all' || doc.category === categoryFilter;
    const matchesSearch = 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (doc.description && doc.description.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-12 pb-12"
    >
      {/* Search Header and Input */}
      <section className="flex flex-col items-center justify-center space-y-4 max-w-2xl mx-auto w-full">
        <div className="flex items-center w-full bg-white/70 backdrop-blur-md rounded-full px-5 py-3 border border-outline-variant/40 shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 transition-all">
          <Search className="w-5 h-5 text-primary mr-3 shrink-0" />
          <input
            className="bg-transparent border-none focus:ring-0 outline-none w-full font-sans text-sm text-on-surface placeholder:text-outline/80"
            placeholder="Rechercher un ouvrage, un auteur ou une discipline..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {(searchQuery || categoryFilter !== 'all') && (
            <button 
              onClick={clearFilters}
              className="p-1 rounded-full hover:bg-surface-container text-on-surface-variant cursor-pointer mr-2"
              title="Effacer les filtres"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="p-1 rounded-full hover:bg-surface-container text-primary cursor-pointer"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Quick category filter tags */}
        {showFilters && (
          <motion.div 
            initial={{ opacity: 0, h: 0 }}
            animate={{ opacity: 1, h: 'auto' }}
            className="flex flex-wrap gap-2 justify-center pt-2"
          >
            {[
              { id: 'all', label: 'Tout' },
              { id: 'eco', label: 'Économie' },
              { id: 'droit', label: 'Droit' },
              { id: 'philo', label: 'Philosophie' },
              { id: 'is', label: 'Sciences Islamiques' },
              { id: 'dev', label: 'Dév. Personnel' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                  categoryFilter === cat.id
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white hover:bg-surface-container text-on-surface-variant border-outline-variant/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>
        )}
      </section>

      {/* Conditionally reveal dynamic search results vs structural folders */}
      <AnimatePresence mode="wait">
        {searchQuery || categoryFilter !== 'all' ? (
          /* Search Results */
          <motion.section
            key="search-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-sans font-extrabold text-lg text-primary">
                Résultats de recherche ({filteredDocs.length})
              </h2>
              <button
                onClick={clearFilters}
                className="text-xs text-primary font-bold hover:underline cursor-pointer"
              >
                Retour aux blocs
              </button>
            </div>

            {filteredDocs.length === 0 ? (
              <div className="text-center py-12 glass-card rounded-2xl flex flex-col items-center justify-center space-y-3">
                <SlidersHorizontal className="w-12 h-12 text-outline/50 animate-bounce" />
                <p className="text-on-surface-variant font-bold">Aucun document ne correspond à vos critères.</p>
                <button
                  onClick={clearFilters}
                  className="bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-xs hover:bg-primary/15 cursor-pointerActive transition-all"
                >
                  Effacer la recherche
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredDocs.map((doc) => {
                  const isBookmarked = bookmarks.includes(doc.id);
                  return (
                    <motion.div
                      layout
                      key={doc.id}
                      className="glass-card rounded-xl overflow-hidden shadow-sm border border-outline-variant/20 flex flex-col justify-between group h-full"
                    >
                      <div className="h-36 overflow-hidden relative bg-surface-container flex items-center justify-center">
                        {doc.imageUrl ? (
                          <img 
                            alt={doc.title}
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                            src={doc.imageUrl}
                          />
                        ) : (
                          <FileText className="w-12 h-12 text-primary-container/30" />
                        )}
                        <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-sm text-primary px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider shadow-sm">
                          {doc.category === 'eco' ? 'Économie' : doc.category === 'droit' ? 'Droit' : doc.category === 'philo' ? 'Philo' : doc.category === 'is' ? 'Islamique' : 'Général'}
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-sans font-bold text-sm text-on-surface leading-tight line-clamp-2" title={doc.title}>
                              {doc.title}
                            </h4>
                            <button
                              onClick={(e) => onToggleBookmark(doc.id, e)}
                              className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer shrink-0"
                            >
                              {isBookmarked ? (
                                <BookmarkCheck className="w-4.5 h-4.5 text-primary" />
                              ) : (
                                <Bookmark className="w-4.5 h-4.5" />
                              )}
                            </button>
                          </div>
                          <p className="text-[11px] text-on-surface-variant mt-1">
                            {doc.author} • {doc.year}
                          </p>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-outline-variant/10">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-on-surface-variant font-medium">Niveau: {doc.level}</span>
                            <span className="text-primary font-black font-mono">
                              {doc.progress > 0 ? `${doc.progress}% lu` : 'Nouveau'}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => onReadDocument(doc)}
                              className="flex-1 py-1.5 bg-primary/5 hover:bg-primary/10 text-primary hover:text-primary-container font-black text-xs rounded-lg cursor-pointer transition-all active:scale-[0.98] text-center"
                            >
                              Ouvrir
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                downloadLibraryDocument(doc.title, doc.author || 'Enseignant', doc.category, doc.level, doc.year);
                              }}
                              className="px-2.5 py-1.5 bg-secondary-container hover:bg-secondary-container-high text-on-secondary-container rounded-lg cursor-pointer transition-all active:scale-[0.98] flex items-center justify-center gap-1 shrink-0"
                              title="Télécharger la fiche d'étude"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span className="text-[10px] font-bold">Fiche</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.section>
        ) : (
          /* Structural Layout / Folders Grid - Same as Screens! */
          <motion.div
            key="folders-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-12"
          >
            {/* Block 1: Académique */}
            <section className="space-y-4">
              <div className="flex items-end justify-between border-b border-outline-variant/20 pb-2">
                <h2 className="font-sans font-extrabold text-lg text-primary">
                  Formation Académique
                </h2>
                <span className="text-xs font-semibold text-on-surface-variant">Bloc 1</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Sciences Éco */}
                <div 
                  onClick={() => setCategoryFilter('eco')}
                  className="glass-card p-5 rounded-xl flex items-center justify-between cursor-pointer group hover:bg-white hover:shadow-md transition-all h-24"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-sans font-extrabold text-sm text-on-surface">Sciences Éco</h3>
                      <p className="text-[11px] text-on-surface-variant">Gestion, microéconomie, statistiques</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-black px-2.5 py-1 bg-primary/10 text-primary rounded-full shrink-0">
                    142 Docs
                  </span>
                </div>

                {/* Droit */}
                <div 
                  onClick={() => setCategoryFilter('droit')}
                  className="glass-card p-5 rounded-xl flex items-center justify-between cursor-pointer group hover:bg-white hover:shadow-md transition-all h-24"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                      <Gavel className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-sans font-extrabold text-sm text-on-surface">Droit</h3>
                      <p className="text-[11px] text-on-surface-variant">Constitutionnel, civil et public</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-black px-2.5 py-1 bg-primary/10 text-primary rounded-full shrink-0">
                    89 Docs
                  </span>
                </div>

                {/* Philo */}
                <div 
                  onClick={() => setCategoryFilter('philo')}
                  className="glass-card p-5 rounded-xl flex items-center justify-between cursor-pointer group hover:bg-white hover:shadow-md transition-all h-24"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                      <Brain className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-sans font-extrabold text-sm text-on-surface">Philo</h3>
                      <p className="text-[11px] text-on-surface-variant">Éthique, pensée, raisonnement</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-black px-2.5 py-1 bg-primary/10 text-primary rounded-full shrink-0">
                    56 Docs
                  </span>
                </div>
              </div>
            </section>

            {/* Block 2: Spiritualité & Croissance */}
            <section className="space-y-4">
              <div className="flex items-end justify-between border-b border-outline-variant/20 pb-2">
                <h2 className="font-sans font-extrabold text-lg text-primary">
                  Spiritualité & Croissance
                </h2>
                <span className="text-xs font-semibold text-on-surface-variant">Bloc 2</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Sciences Islamiques */}
                <div 
                  onClick={() => setCategoryFilter('is')}
                  className="glass-card p-5 rounded-xl flex items-center cursor-pointer group hover:bg-white hover:shadow-md transition-all h-28"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary shrink-0 mr-4 group-hover:scale-102 transition-transform">
                    <BookMarked className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0 mr-4">
                    <h3 className="font-sans font-extrabold text-sm text-on-surface leading-tight">
                      Sciences Islamiques
                    </h3>
                    <p className="text-[11px] text-on-surface-variant truncate mt-0.5">
                      Fidélité au créateur, étude du Coran, Hadiths, Fiqh, Sira
                    </p>
                  </div>
                  <span className="font-mono text-[10px] font-black px-3 py-1 bg-primary text-white rounded-full shrink-0">
                    256 Docs
                  </span>
                </div>

                {/* Dév. Personnel */}
                <div 
                  onClick={() => setCategoryFilter('dev')}
                  className="glass-card p-5 rounded-xl flex items-center cursor-pointer group hover:bg-white hover:shadow-md transition-all h-28"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary shrink-0 mr-4 group-hover:scale-102 transition-transform">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0 mr-4">
                    <h3 className="font-sans font-extrabold text-sm text-on-surface leading-tight">
                      Dév. Personnel & Leadership
                    </h3>
                    <p className="text-[11px] text-on-surface-variant truncate mt-0.5">
                      Gestion du temps, productivité, parole publique, intégrité
                    </p>
                  </div>
                  <span className="font-mono text-[10px] font-black px-3 py-1 bg-primary text-white rounded-full shrink-0">
                    112 Docs
                  </span>
                </div>
              </div>
            </section>

            {/* Block 3: Innovation & Business */}
            <section className="space-y-4">
              <div className="flex items-end justify-between border-b border-outline-variant/20 pb-2">
                <h2 className="font-sans font-extrabold text-lg text-primary">
                  Innovation & Business
                </h2>
                <span className="text-xs font-semibold text-on-surface-variant">Bloc 3</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Création de projet */}
                <div 
                  onClick={() => {
                    setCategoryFilter('all');
                    setQueryAndSearch('projet');
                  }}
                  className="relative overflow-hidden group glass-card p-6 rounded-2xl flex flex-col items-center text-center cursor-pointer hover:shadow-md transition-all hover:bg-white"
                >
                  <div className="absolute top-2 right-2 opacity-5 text-primary group-hover:opacity-10 transition-opacity">
                    <Rocket className="w-24 h-24" />
                  </div>
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-105 transition-transform">
                    <Rocket className="w-6 h-6" />
                  </div>
                  <h3 className="font-sans font-extrabold text-sm text-on-surface mb-1">
                    Création de projet
                  </h3>
                  <p className="text-[11px] text-on-surface-variant max-w-sm mb-3 text-center">
                    Méthodologies agiles, planification stratégique, rédaction de business plans.
                  </p>
                  <span className="text-xs font-extrabold text-primary hover:underline">
                    45 Guides Pratiques
                  </span>
                </div>

                {/* Entrepreneuriat */}
                <div 
                  onClick={() => {
                    setCategoryFilter('all');
                    setQueryAndSearch('entrepreneuriat');
                  }}
                  className="relative overflow-hidden group glass-card p-6 rounded-2xl flex flex-col items-center text-center cursor-pointer hover:shadow-md transition-all hover:bg-white"
                >
                  <div className="absolute top-2 right-2 opacity-5 text-primary group-hover:opacity-10 transition-opacity">
                    <Store className="w-24 h-24" />
                  </div>
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-105 transition-transform">
                    <Store className="w-6 h-6" />
                  </div>
                  <h3 className="font-sans font-extrabold text-sm text-on-surface mb-1">
                    Entrepreneuriat
                  </h3>
                  <p className="text-[11px] text-on-surface-variant max-w-sm mb-3">
                    Études conjoncturelles, modèles d'affaires, négociation, pitch et investissement.
                  </p>
                  <span className="text-xs font-extrabold text-primary hover:underline">
                    67 Ressources
                  </span>
                </div>
              </div>
            </section>

            {/* Block 4: Laboratoire des Langues */}
            <section className="space-y-4">
              <div className="flex items-end justify-between border-b border-outline-variant/20 pb-2">
                <h2 className="font-sans font-extrabold text-lg text-primary">
                  Laboratoire des Langues
                </h2>
                <span className="text-xs font-semibold text-on-surface-variant">Bloc 4</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { flag: '🇬🇧', label: 'Anglais', desc: '320 Cours', query: 'anglais' },
                  { flag: '🇸🇦', label: 'Arabe', desc: '215 Cours', query: 'arabe' },
                  { flag: '🇪🇸', label: 'Espagnol', desc: '88 Cours', query: 'espagnol' },
                  { flag: '🇩🇪', label: 'Allemand', desc: '54 Cours', query: 'allemand' },
                ].map((lang) => (
                  <div
                    key={lang.label}
                    onClick={() => setQueryAndSearch(lang.query)}
                    className="glass-card p-5 rounded-xl text-center cursor-pointer group hover:bg-white hover:shadow-md transition-all"
                  >
                    <span 
                      className="text-3.5xl inline-block mb-2 group-hover:scale-110 transition-transform origin-center"
                      role="img"
                      aria-label="Drapeau"
                    >
                      {lang.flag}
                    </span>
                    <h4 className="font-sans font-extrabold text-sm text-on-surface">
                      {lang.label}
                    </h4>
                    <p className="text-[11px] text-on-surface-variant mt-0.5">{lang.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  function setQueryAndSearch(term: string) {
    setSearchQuery(term);
  }
}
