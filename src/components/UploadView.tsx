import React, { useState, useRef } from 'react';
import { 
  Upload, 
  FileText, 
  Trash2, 
  Tag, 
  X, 
  Send, 
  CheckCircle, 
  Paperclip,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LibraryDocument } from '../types';

interface UploadViewProps {
  onAddDocument: (newDoc: Partial<LibraryDocument>) => void;
  setView: (view: string) => void;
}

export default function UploadView({ onAddDocument, setView }: UploadViewProps) {
  // Form State
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('L1');
  const [year, setYear] = useState('2023-2024');
  const [keywords, setKeywords] = useState('');
  const [tags, setTags] = useState<string[]>(['cours', 'examen']);
  const [certified, setCertified] = useState(false);

  // File Upload Simulation State
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') {
        setFile(droppedFile);
      } else {
        alert('Veuillez sélectionner un document PDF valide (.pdf).');
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Keyboard tag insertion
  const handleKeywordKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === ',' || e.key === 'Enter') {
      e.preventDefault();
      const newTag = keywords.trim().toLowerCase().replace(/,/g, '');
      if (newTag && !tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setKeywords('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      alert('Veuillez joindre le fichier PDF de votre cours.');
      return;
    }

    if (!certified) {
      alert('Vous devez certifier que vous possédez les droits du document.');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      onAddDocument({
        title,
        author: author || 'Enseignant',
        description,
        category,
        level,
        year,
        tags,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      });

      setIsSubmitting(false);
      setIsSuccess(true);

      // Reset Form fields
      setTitle('');
      setAuthor('');
      setDescription('');
      setCategory('');
      setTags(['cours']);
      setFile(null);
      setCertified(false);

      // Redirect or clear alert after 2 seconds
      setTimeout(() => {
        setIsSuccess(false);
        setView('profile'); // Envoie l'étudiant vers son profil pour voir son document soumis
      }, 3000);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 pb-12"
    >
      <div className="flex items-center gap-3 border-b border-outline-variant/20 pb-3">
        <h2 className="font-sans font-extrabold text-xl text-primary">
          Déposer un document
        </h2>
        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider bg-surface-container px-2.5 py-1 rounded-full">
          Savoir Collectif
        </span>
      </div>

      <AnimatePresence mode="wait">
        {isSuccess ? (
          /* SUCCESS TOAST VIEW */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center bg-white border border-outline-variant/30 rounded-2xl p-8 py-12 shadow-sm space-y-4 max-w-md mx-auto"
          >
            <div className="w-16 h-16 bg-primary-container/20 rounded-full flex items-center justify-center text-primary mx-auto">
              <CheckCircle className="w-9 h-9" />
            </div>
            <div className="space-y-1">
              <h3 className="font-sans font-extrabold text-lg text-on-surface">
                Soumission Réussie !
              </h3>
              <p className="text-xs text-on-surface-variant">
                Votre document a été envoyé avec succès aux modérateurs de l'AEEMCI pour validation.
              </p>
            </div>
            <p className="text-[10px] font-bold text-primary animate-pulse">
              Redirection vers la liste de vos documents suspendus...
            </p>
          </motion.div>
        ) : (
          /* MAIN FORM */
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* FILE INGESTION DROPZONE */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`glass-card p-6 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer select-none transition-all group ${
                isDragging 
                  ? 'border-primary bg-primary/5' 
                  : 'border-outline-variant/60 hover:border-primary hover:bg-primary/5'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileSelect} 
                className="hidden" 
                accept=".pdf"
              />
              
              {!file ? (
                <div className="py-6 space-y-3">
                  <div className="w-14 h-14 bg-primary-container/10 rounded-full flex items-center justify-center text-primary mx-auto group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-sans font-extrabold text-sm text-primary">
                      Glissez votre PDF ici
                    </p>
                    <p className="text-xs text-on-surface-variant font-medium mt-1">
                      Ou cliquez pour parcourir vos dossiers locaux
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-outline uppercase tracking-widest block">
                    Format requis: PDF • Taille max: 20MB
                  </span>
                </div>
              ) : (
                <div className="py-4 w-full max-w-md mx-auto flex items-center justify-between p-3.5 bg-primary-container/10 rounded-xl">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="text-left min-w-0">
                      <p className="text-xs font-extrabold text-primary truncate leading-tight">
                        {file.name}
                      </p>
                      <p className="text-[10px] text-on-surface-variant font-bold">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB • PDF Document
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleRemoveFile}
                    className="p-1.5 rounded-full hover:bg-error-container hover:text-error text-on-surface-variant transition-colors cursor-pointer"
                    title="Supprimer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* FORM METADATA GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* LEFT GROUP */}
              <div className="space-y-4">
                <div className="glass-card p-5 rounded-2xl space-y-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
                      Titre du document *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: Introduction au Fiqh Islamique"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-semibold text-on-surface placeholder:text-outline/60"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
                      Auteur ou Enseignant
                    </label>
                    <input 
                      type="text" 
                      placeholder="Ex: Dr. Ahmed Moussa"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-semibold text-on-surface placeholder:text-outline/60"
                    />
                  </div>
                </div>

                <div className="glass-card p-5 rounded-2xl flex flex-col gap-1.5">
                  <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
                    Résumé / Description
                  </label>
                  <textarea 
                    rows={4}
                    placeholder="Résumez brièvement les chapitres traités, le programme ou les points essentiels abordés dans ce document..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-semibold text-on-surface placeholder:text-outline/60 resize-none"
                  />
                </div>
              </div>

              {/* RIGHT GROUP */}
              <div className="space-y-4">
                <div className="glass-card p-5 rounded-2xl space-y-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
                      Catégorie *
                    </label>
                    <select 
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-bold text-on-surface outline-none cursor-pointer"
                    >
                      <option value="">Sélectionnez une catégorie</option>
                      <option value="eco">Sciences Économiques</option>
                      <option value="droit">Droit & Jurisprudence Civile</option>
                      <option value="philo">Philosophie & Éthique</option>
                      <option value="is">Études Islamiques</option>
                      <option value="dev">Développement Personnel & Leadership</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
                        Niveau *
                      </label>
                      <select 
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-bold text-on-surface outline-none cursor-pointer"
                      >
                        <option value="L1">L1</option>
                        <option value="L2">L2</option>
                        <option value="L3">L3</option>
                        <option value="M1">M1</option>
                        <option value="M2">M2</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
                        Année d'édition
                      </label>
                      <input 
                        type="text" 
                        placeholder="Ex: 2024"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-semibold text-on-surface placeholder:text-outline/60"
                      />
                    </div>
                  </div>
                </div>

                <div className="glass-card p-5 rounded-2xl space-y-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-primary" />
                      <span>Mots-clés / Tags</span>
                    </label>
                    
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span 
                          key={tag}
                          className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-extrabold flex items-center gap-1 shrink-0"
                        >
                          <span>{tag}</span>
                          <X 
                            onClick={() => handleRemoveTag(tag)}
                            className="w-3 h-3 cursor-pointer hover:text-error" 
                          />
                        </span>
                      ))}
                    </div>

                    <input 
                      type="text" 
                      placeholder="Tapez un mot puis virgule ou entrée..."
                      value={keywords}
                      onChange={(e) => setKeywords(e.target.value)}
                      onKeyDown={handleKeywordKeyDown}
                      className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-semibold text-on-surface placeholder:text-outline/60"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* CERTIFICATION COPYRIGHT */}
            <div className="flex items-start gap-3 p-2 bg-background/50 rounded-xl border border-outline-variant/20">
              <input 
                id="certify"
                type="checkbox" 
                checked={certified}
                onChange={(e) => setCertified(e.target.checked)}
                className="mt-1 w-5 h-5 text-primary bg-white border-outline-variant rounded focus:ring-primary cursor-pointer"
              />
              <label htmlFor="certify" className="text-xs text-on-surface-variant font-medium leading-relaxed select-none cursor-pointer">
                Je certifie que je possède les droits de redistribution sur ce document ou qu'il s'agit d'une œuvre ouverte, et j'autorise les étudiants de l'AEEMCI à y avoir accès.
              </label>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-sm shadow-md hover:shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer select-none border-noneActive"
            >
              {isSubmitting ? (
                <>
                  <Upload className="w-4 h-4 animate-spin" />
                  <span>Envoi en cours...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Soumettre pour validation</span>
                </>
              )}
            </button>
          </form>
        )}
      </AnimatePresence>

      {/* WHY CONTRIBUTE SECTION */}
      <section className="glass-card rounded-2xl overflow-hidden flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/3 h-44 relative overflow-hidden shrink-0">
          <img 
            alt="Library Desk" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsO_sTnDBgcQmJpYumJnDAQ5rMYKWDiDSqEbyybRH-SnXbjBKQPpvbpzb34OwS_JrtgFiwZzjQKpY5RK3GVKtmE7_FBpXnEIIV_2GObGsnWqa3ahe2Vxtf8SKf4iRaTgL2RBZvI2g5mzFZh6MUQ4y30CrX3F2EFBH6WfYWLbJ--BRj_Y2n3DCdAl4pm6SDKaKsX1GaKIYKS7dzEifzw_bK1TnQVi9E7B7mPbSoljHEnqi64AcPg3Zhx4oXkRZutMxlRV5uE3Q7Kfg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
            <span className="text-white font-extrabold text-xs flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#89f9ab]" /> Contribuez au savoir commun
            </span>
          </div>
        </div>
        <div className="p-6 flex-1 space-y-2">
          <h3 className="font-sans font-extrabold text-[#006a37] text-base">
            Pourquoi partager vos ressources ?
          </h3>
          <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
            Le partage de connaissances est une valeur fondamentale de l'AEEMCI. En partageant des fiches de qualité, vous aidez directement vos pairs de l'Université Peleforo Gon Coulibaly à réussir leur intégration et leur cursus universitaire. Chaque dossier fait l'objet d'un examen approfondi par nos modérateurs.
          </p>
        </div>
      </section>
    </motion.div>
  );
}
