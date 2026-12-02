import { useState } from 'react';
import { 
  Users, 
  Files, 
  Clock, 
  Wallet, 
  Check, 
  X, 
  ShieldAlert, 
  TrendingUp, 
  ShieldCheck,
  UserCheck,
  MoreVertical,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LibraryDocument, Donation } from '../types';

interface AdminViewProps {
  documents: LibraryDocument[];
  onApproveDoc: (docId: string) => void;
  onRejectDoc: (docId: string) => void;
  donations: Donation[];
}

export default function AdminView({ 
  documents, 
  onApproveDoc, 
  onRejectDoc,
  donations
}: AdminViewProps) {
  const [showSecurityLog, setShowSecurityLog] = useState(false);

  // Filter out pending (not approved) documents
  const pendingDocs = documents.filter((doc) => !doc.approved);

  // Apportons une petite simulation dynamique d'ajout d'admin
  const stats = [
    { label: 'Nouveaux Étudiants', value: '1,284', trend: '+12%', color: 'text-primary' },
    { label: 'Documents Archivés', value: documents.filter(d => d.approved).length.toString(), trend: '+5%', color: 'text-primary' },
    { label: 'Attente Validation', value: pendingDocs.length.toString(), trend: pendingDocs.length.toString(), trendColor: 'text-error font-black', color: 'text-error' },
    { label: 'Dons du Mois', value: '850k CFA', trend: 'Stable', color: 'text-primary' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-10 pb-12"
    >
      {/* Welcome Title */}
      <section className="space-y-1">
        <h2 className="font-sans font-extrabold text-xl md:text-2xl text-on-surface">
          Dashboard Administrateur
        </h2>
        <p className="text-sm text-on-surface-variant font-medium leading-none">
          Aperçu global des activités et validations de ressources en attente.
        </p>
      </section>

      {/* Stats Cards Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card p-5 rounded-xl flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-black uppercase tracking-wider ${stat.trendColor || 'text-primary'}`}>
                {stat.trend}
              </span>
              <Activity className="w-4 h-4 text-primary/40" />
            </div>
            <div>
              <span className="text-xs text-on-surface-variant font-extrabold block">
                {stat.label}
              </span>
              <span className="font-sans font-extrabold text-2xl text-on-surface block mt-1">
                {stat.value}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Activities and Recent Donations row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Activity Curve chart container */}
        <div className="lg:col-span-2 glass-card p-5 rounded-xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-sans font-extrabold text-sm text-on-surface">
              Activité de la Plateforme (Docs consultés)
            </h3>
            <span className="bg-surface-container px-2.5 py-1 text-[10px] font-bold text-on-surface-variant rounded">
              Hebdomadaire
            </span>
          </div>

          <div className="h-56 bg-surface-container-low/30 rounded-xl relative overflow-hidden flex flex-col justify-between p-4 border border-outline-variant/10">
            {/* SVG graph representation */}
            <svg className="absolute inset-0 w-full h-full p-4" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#006a37" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#006a37" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path 
                d="M 0 85 M 0 65 Q 15 25, 30 55 T 60 40 T 80 15 T 100 25 L 100 100 L 0 100 Z" 
                fill="url(#chartGrad)"
              />
              <path 
                d="M 0 65 Q 15 25, 30 55 T 60 40 T 80 15 T 100 25" 
                fill="none" 
                stroke="#006a37" 
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path 
                d="M 0 80 Q 20 60, 40 75 T 70 50 T 100 45" 
                fill="none" 
                stroke="#bdcabc" 
                strokeWidth="1.5" 
                strokeDasharray="3"
                strokeLinecap="round"
              />
            </svg>

            <div className="flex-1" />
            <div className="z-10 flex justify-between text-[10px] font-bold text-on-surface-variant pt-2 border-t border-outline-variant/10">
              <span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span><span>Dim</span>
            </div>
          </div>
        </div>

        {/* Donations Column */}
        <div className="glass-card p-5 rounded-xl flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-sans font-extrabold text-sm text-on-surface mb-3">
              Dons Récents
            </h3>
            <div className="space-y-3">
              {donations.map((d) => (
                <div key={d.id} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-primary/5 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xs select-none">
                      {d.donorName.substring(0, 1)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-on-surface leading-snug">{d.donorName}</p>
                      <p className="text-[10px] text-on-surface-variant font-medium">{d.timeAgo}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-extrabold text-primary">
                    +{d.amount.toLocaleString()} F
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => alert("Chargement du registre de dons complet...")}
            className="w-full py-2 bg-primary/5 hover:bg-primary/10 text-primary font-bold text-xs rounded-lg cursor-pointer transition-colors"
          >
            Voir tout le registre
          </button>
        </div>
      </section>

      {/* PENDING DOCUMENTS VALIDATION GRID/TABLE */}
      <section className="glass-card rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm">
        <div className="p-5 border-b border-outline-variant/30 flex justify-between items-center">
          <h3 className="font-sans font-extrabold text-sm text-on-surface">
            Documents en attente de validation ({pendingDocs.length})
          </h3>
          <span className="text-[10px] font-bold text-error uppercase tracking-wider bg-error-container/30 px-2 py-0.5 rounded">
            Urgent
          </span>
        </div>

        <div className="overflow-x-auto">
          {pendingDocs.length === 0 ? (
            <div className="p-8 text-center text-xs text-on-surface-variant font-bold space-y-1">
              <p>Aucun document en attente d'approbation !</p>
              <p className="font-medium text-[11px] opacity-75">
                Utilisez l'onglet "Déposer" en tant qu'étudiant pour soumettre un cours de démo, puis revenez ici pour l'approuver.
              </p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-low text-on-surface-variant font-black text-[10px] uppercase tracking-wider border-b border-outline-variant/20">
                <tr>
                  <th className="p-4 pl-6">Titre du Document</th>
                  <th className="p-4">Soumetteur</th>
                  <th className="p-4">Discipline</th>
                  <th className="p-4">Taille</th>
                  <th className="p-4 text-right pr-6">Décision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-xs">
                {pendingDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-primary/5 transition-all">
                    <td className="p-4 pl-6 font-extrabold text-on-surface leading-snug">
                      {doc.title}
                      <span className="block text-[10px] text-on-surface-variant font-bold mt-0.5">
                        Auteur: {doc.author} • Année {doc.year}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-on-surface-variant">
                      {doc.submitter}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-extrabold uppercase">
                        {doc.category === 'eco' ? 'Éco' : doc.category === 'droit' ? 'Droit' : doc.category === 'philo' ? 'Philo' : doc.category === 'is' ? 'Islamique' : 'Général'}
                      </span>
                    </td>
                    <td className="p-4 font-mono font-bold text-on-surface-variant">
                      {doc.fileSize || '1.8 MB'}
                    </td>
                    <td className="p-4 text-right pr-6">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => onApproveDoc(doc.id)}
                          className="p-1.5 rounded-lg bg-primary text-white hover:bg-primary-container transition-colors cursor-pointer"
                          title="Approuver le document"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onRejectDoc(doc.id)}
                          className="p-1.5 rounded-lg bg-error-container text-error hover:bg-error hover:text-white transition-all cursor-pointer"
                          title="Rejeter le document"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* SECURITY AND ROLES SECTIONS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Roles management list */}
        <div className="glass-card p-5 rounded-xl space-y-4">
          <h3 className="font-sans font-extrabold text-sm text-on-surface">
            Gestion des Rôles
          </h3>
          <div className="space-y-2">
            {[
              { role: 'Administrateurs', count: '3 membres', icon: ShieldCheck },
              { role: 'Modérateurs actifs', count: '8 membres', icon: Clock },
              { role: 'Étudiants Certifiés UPGC', count: '1,240 membres', icon: UserCheck }
            ].map((r, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border border-outline-variant/20 rounded-lg bg-background/50">
                <div className="flex items-center gap-3">
                  <r.icon className="w-4 h-4 text-primary" />
                  <div>
                    <p className="text-xs font-bold text-on-surface">{r.role}</p>
                    <p className="text-[10px] text-on-surface-variant font-medium">{r.count}</p>
                  </div>
                </div>
                <MoreVertical className="w-4 h-4 text-outline cursor-pointer" />
              </div>
            ))}
          </div>
        </div>

        {/* Security Alerts and details */}
        <div className="glass-card p-5 rounded-xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h3 className="font-sans font-extrabold text-sm text-on-surface">
              Alerte de Sécurité Réseau
            </h3>
            
            <div className="bg-error-container/30 border-l-4 border-error p-4 rounded-r-lg space-y-1">
              <div className="flex items-center gap-2 text-error">
                <ShieldAlert className="w-4.5 h-4.5 shrink-0" />
                <span className="text-xs font-extrabold">Tentative d'accès bloquée</span>
              </div>
              <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed">
                Une tentative de connexion frauduleuse depuis une IP externe inconnue à UPGC Korhogo a été interceptée par le pare-feu il y a 30 minutes.
              </p>
            </div>
          </div>

          <button 
            onClick={() => {
              setShowSecurityLog(true);
              alert("Accès sécurisé au journal système : Firewall actif, aucun dommage détecté.");
            }}
            className="w-full py-2.5 bg-inverse-surface hover:opacity-90 text-inverse-on-surface font-bold text-xs rounded-lg cursor-pointer transition-opacity"
          >
            Consulter le journal de sécurité
          </button>
        </div>
      </section>
    </motion.div>
  );
}
