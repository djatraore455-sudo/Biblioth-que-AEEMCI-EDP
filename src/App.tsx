import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';

// Views
import HomeView from './components/HomeView';
import LibraryView from './components/LibraryView';
import QuizView from './components/QuizView';
import ProfileView from './components/ProfileView';
import AdminView from './components/AdminView';
import UploadView from './components/UploadView';
import ReaderModal from './components/ReaderModal';
import SupportView from './components/SupportView';

import { LibraryDocument, Donation, ViewType } from './types';

const INITIAL_DOCUMENTS: LibraryDocument[] = [
  {
    id: 'd1',
    title: 'Introduction au Fiqh',
    author: 'Dr. Ahmed Moussa',
    description: 'Une étude exhaustive de la méthodologie de la jurisprudence et des règles de déduction applicables au Fiqh.',
    category: 'is',
    level: 'L2',
    year: '2024',
    progress: 75,
    tags: ['Islamique', 'Fiqh', 'Sira'],
    date: '12 Oct 2024',
    approved: true,
    submitter: 'Moi',
    fileSize: '3.2 MB',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACEx1GE_IV0idc7DhzfTs-91eOJZNZRxBFaqApiJnptHcLKFwkBg7ypKWdJjyHWR9csO2FrFsynNa6yBbW0Iwy29enPH-erLIVBbng9ax2fWLP7gQtQZc_fKqnDUw7Q-pitngA2b5bDF-Up4aV4yRQPIaLeFwBOqdG6zu_xN1S8TVWQPv9VwqIoARoXpG-Chqapl__qvULivqB75gcQmYXvBRSC7SHcl8aR_CWBEHh8r5oDJdWj2wPJWK53AJMDTL5Oq5Q-XCNFo0'
  },
  {
    id: 'd2',
    title: 'Algèbre Avancée L2 / Matrices',
    author: 'Pr. Kouadio',
    description: 'Cours avancé d\'algèbre linéaire couvrant les transformations, les déterminants et les valeurs propres pour L2.',
    category: 'eco',
    level: 'L2',
    year: '2023',
    progress: 0,
    tags: ['Économie', 'Mathématiques', 'Matrices'],
    date: '10 Oct 2023',
    approved: true,
    submitter: 'Moi',
    fileSize: '4.8 MB',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-2fnCkE_VBoDiPl-lv0EwxDj0huHAXtc49pnax4mJvpBQ4TQIXWNx6QAKTbQjFmxw8_IV6DVCcBwUqsLvzsr5nupNsUrU_YR9jeHi_-xel1W9VxL4oKOqzHeOSYmWJ6FeC2efVOYhz4z1aMHgljv7TiXisP3WvTegs5l8BdRofOBJ9fFFDNKD_qk4FYFdJ4axlJzTxyVXoOYnf0AoAhLmD3ssp8vxylxV7iZfUpvIYDVtLOI5WOLbZcs2fzyO6GzeGzLEM6h7Ni8'
  },
  {
    id: 'd3',
    title: 'Microéconomie I: Équilibres de marché',
    author: 'L3 Économie',
    description: 'Une analyse rigoureuse de la thématique des équilibres et des distorsions tarifaires en microéconomie.',
    category: 'eco',
    level: 'L3',
    year: '2024',
    progress: 30,
    tags: ['Économie', 'Finance', 'Statistiques'],
    date: '14 Mars 2024',
    approved: true,
    submitter: 'Étudiant PGC',
    fileSize: '1.9 MB',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoH7Aq6bt9AdcwPaTuQ09IluwP-YBgjMPHzc3XtJpHMBUqBPG8AIV5qAKDclI4ySVjv9MlUwRYK4J0KSENAaLaZzqNbh4O2K4jqDlGMYBMFtSSM90vAeBWD0ec0npXuTrywzYn2yB3FFOgs0JXX-WsuTOn11ZHU-sA1__30Mdl-_EXpNE3dwQXOLISvsml0XopCk-75MXbzVoHbAt6PVLyPJK7H7oFfBLUbVg74eCUSjtKO9L2FgphZKTOwJHMYWYKhMRKndlmTwA'
  },
  {
    id: 'd4',
    title: 'Éthique et Spiritualité / Cercle d’étude',
    author: 'Cercle de réflexion',
    description: 'Essai philosophique sur le sens de l’éthique de l’étudiant au quotidien et l’étude de la sagesse.',
    category: 'philo',
    level: 'M1',
    year: '2024',
    progress: 90,
    tags: ['Philosophie', 'Sagesse', 'Éthique'],
    date: '28 Fév 2024',
    approved: true,
    submitter: 'Étudiant PGC',
    fileSize: '2.5 MB',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBf4s9Wav_otIx6GzQ2ADR97_y461U2XbTDowFfSNq3JLXQor2iiEfzEiJgFGQ13pup9YXAI8HIsQfNAtALT6uWP-jIBgFRynp0TQ9o83hB1DY5NPpFgfb50AImroafEYion_u2ySEOKQnmT_Ah91HS0y7ETrZQ6JajpriQpQkp_AlH_zUvdy3dNVwamBCT8uBylAOuus25VeQpLkVdflQZpxDRbhCCZg3MMdf15EHCHo8fIRB2EblNYtCdEUKVHKBuaietteHFAB0'
  }
];

const INITIAL_DONATIONS: Donation[] = [
  { id: 'dn1', donorName: 'Ali Traoré', amount: 5000, timeAgo: 'Il y a 2 heures', date: '21 Mai 2024' },
  { id: 'dn2', donorName: 'Mariam Koné', amount: 15000, timeAgo: 'Hier', date: '20 Mai 2024' },
  { id: 'dn3', donorName: 'Donateur Anonyme', amount: 2500, timeAgo: 'Hier', date: '20 Mai 2024' }
];

export default function App() {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [currentView, setView] = useState<ViewType>('home');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [points, setPoints] = useState<number>(1240); // Initial XP Points
  const [documents, setDocuments] = useState<LibraryDocument[]>(() => {
    const saved = localStorage.getItem('aeemci_documents');
    return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
  });
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('aeemci_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });
  const [donations, setDonations] = useState<Donation[]>(INITIAL_DONATIONS);

  // Active reading modal states
  const [activeReadingDoc, setActiveReadingDoc] = useState<LibraryDocument | null>(null);

  // Persistent storage simulation
  useEffect(() => {
    localStorage.setItem('aeemci_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('aeemci_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Points/XP accumulator
  const addPoints = (pointsToAdd: number) => {
    setPoints((prev) => prev + pointsToAdd);
  };

  // Toggle dynamic bookmarks
  const onToggleBookmark = (docId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setBookmarks((prev) => 
      prev.includes(docId) ? prev.filter(id => id !== docId) : [...prev, docId]
    );
  };

  // Donations additions
  const onAddDonation = (newDonation: Omit<Donation, 'id' | 'timeAgo' | 'date'>) => {
    const freshDonation: Donation = {
      id: `dn_${Date.now()}`,
      donorName: newDonation.donorName,
      amount: newDonation.amount,
      timeAgo: "À l'instant",
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
    };
    setDonations((prev) => [freshDonation, ...prev]);
  };

  // Student upload additions
  const onAddDocument = (newDoc: Partial<LibraryDocument>) => {
    const freshDoc: LibraryDocument = {
      id: `doc_${Date.now()}`,
      title: newDoc.title || 'Sans titre',
      author: newDoc.author || 'Enseignant',
      description: newDoc.description || 'Aucun résumé disponible.',
      category: newDoc.category || 'eco',
      level: newDoc.level || 'L1',
      year: newDoc.year || '2024',
      progress: 0,
      tags: newDoc.tags || ['cours'],
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
      approved: false, // Wait for admin validation
      submitter: 'Moi',
      fileSize: newDoc.fileSize || '1.5 MB'
    };
    setDocuments((prev) => [freshDoc, ...prev]);
  };

  // Admin validation events
  const onApproveDoc = (docId: string) => {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === docId ? { ...doc, approved: true } : doc))
    );
    alert('Document approuvé avec succès et répertorié dans la bibliothèque publique !');
  };

  const onRejectDoc = (docId: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== docId));
    alert('Document rejeté et retiré de l’échéancier.');
  };

  const onReadDocument = (doc: LibraryDocument) => {
    setActiveReadingDoc(doc);
  };

  const handleCloseReader = (finalProgress: number, bonusXP: number) => {
    if (activeReadingDoc) {
      setDocuments((prev) =>
        prev.map((d) => 
          d.id === activeReadingDoc.id 
            ? { ...d, progress: Math.max(d.progress, finalProgress) } 
            : d
        )
      );
      if (bonusXP > 0) {
        addPoints(bonusXP);
      }
    }
    setActiveReadingDoc(null);
  };

  // Trigger categorised search
  const handleSearchClick = () => {
    setView('library');
    setCategoryFilter('all');
  };

  return (
    <div className="min-h-screen bg-background font-sans text-on-surface antialiased flex flex-col">
      {/* Top Application Bar */}
      <Header 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
        onSearchClick={handleSearchClick}
        points={points}
      />

      <div className="flex pt-16 flex-1 h-[calc(100vh-64px)] overflow-hidden">
        {/* Sidebar Left Navigation on Desktops */}
        <Sidebar 
          currentView={currentView} 
          setView={setView} 
          isAdmin={isAdmin}
          points={points}
        />

        {/* Primary Page Workspace Content Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {currentView === 'home' && (
                <HomeView 
                  documents={documents.filter(d => d.approved)}
                  setView={setView}
                  setCategoryFilter={setCategoryFilter}
                  onReadDocument={onReadDocument}
                  onToggleBookmark={onToggleBookmark}
                  bookmarks={bookmarks}
                />
              )}

              {currentView === 'library' && (
                <LibraryView 
                  documents={documents.filter(d => d.approved)}
                  categoryFilter={categoryFilter}
                  setCategoryFilter={setCategoryFilter}
                  onReadDocument={onReadDocument}
                  onToggleBookmark={onToggleBookmark}
                  bookmarks={bookmarks}
                />
              )}

              {currentView === 'quiz' && (
                <QuizView 
                  points={points}
                  addPoints={addPoints}
                />
              )}

              {currentView === 'upload' && (
                <UploadView 
                  onAddDocument={onAddDocument}
                  setView={setView}
                />
              )}

              {currentView === 'admin' && isAdmin && (
                <AdminView 
                  documents={documents}
                  onApproveDoc={onApproveDoc}
                  onRejectDoc={onRejectDoc}
                  donations={donations}
                />
              )}

              {currentView === 'profile' && (
                <ProfileView 
                  documents={documents}
                  bookmarks={bookmarks}
                  points={points}
                />
              )}

              {currentView === 'support' && (
                <SupportView 
                  onAddDonation={onAddDonation}
                  setView={setView}
                  addPoints={addPoints}
                />
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Mobile devices Navigation tray bar */}
      <BottomNav 
        currentView={currentView} 
        setView={setView} 
        isAdmin={isAdmin}
      />

      {/* Simulated text document page-flip Reader Modal */}
      <AnimatePresence>
        {activeReadingDoc && (
          <ReaderModal 
            document={activeReadingDoc} 
            onClose={handleCloseReader}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
