import React, { useState } from 'react';
import { 
  HeartHandshake, 
  Coins, 
  Smartphone, 
  User, 
  MessageSquare, 
  CheckCircle, 
  Heart, 
  Award,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Donation } from '../types';

interface SupportViewProps {
  onAddDonation: (donation: Omit<Donation, 'id' | 'timeAgo' | 'date'>) => void;
  setView: (view: any) => void;
  addPoints: (points: number) => void;
}

export default function SupportView({ onAddDonation, setView, addPoints }: SupportViewProps) {
  const [donorName, setDonorName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [amount, setAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState('');
  const [operator, setOperator] = useState('orange');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSimulatedOTP, setShowSimulatedOTP] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Suggested quick amounts (FCFA)
  const PRESET_AMOUNTS = [1000, 2000, 5000, 10000, 25000];

  const handlePresetSelect = (preset: number) => {
    setAmount(preset);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomAmount(value);
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed) && parsed > 0) {
      setAmount(parsed);
    } else {
      setAmount(0);
    }
  };

  const handleStartDonation = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) {
      alert('Veuillez spécifier un montant de don valide supérieur à 0 FCFA.');
      return;
    }
    if (!isAnonymous && !donorName.trim()) {
      alert('Veuillez renseigner votre nom ou cocher la case "Faire un don anonyme".');
      return;
    }
    if (!phoneNumber) {
      alert('Veuillez introduire votre numéro de téléphone Mobile Money.');
      return;
    }

    setIsSubmitting(true);
    // Simulate generation of payment notification / push request
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSimulatedOTP(true);
    }, 1500);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 4) {
      alert('Veuillez saisir le code de confirmation simulé à 4 chiffres.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSimulatedOTP(false);
      setIsSuccess(true);

      // Trigger callback to persist donation to parent App state
      const finalName = isAnonymous ? 'Donateur Anonyme' : donorName.trim();
      onAddDonation({
        donorName: finalName,
        amount
      });

      // Award XP points to student for supporting!
      addPoints(Math.floor(amount / 10)); // 1 XP for every 10 CFA donated
    }, 2000);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setDonorName('');
    setIsAnonymous(false);
    setAmount(5000);
    setCustomAmount('');
    setPhoneNumber('');
    setMessage('');
    setOtpCode('');
  };

  // Static progress info (simulated crowd-funding)
  const currentRaised = 627500;
  const targetGoal = 1000000;
  const percentage = Math.min(100, Math.round((currentRaised / targetGoal) * 100));

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 pb-12"
      id="donation-view-root"
    >
      {/* Title Header */}
      <div className="flex items-center gap-3 border-b border-outline-variant/20 pb-3">
        <h2 className="font-sans font-extrabold text-xl text-primary">
          Faire un Don & Soutenir
        </h2>
        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider bg-surface-container px-2.5 py-1 rounded-full flex items-center gap-1">
          <Heart className="w-3 h-3 text-error fill-error" /> Solidarité AEEMCI
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: INTRO & CROWDFUNDING PROGRESS */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 rounded-2xl space-y-5">
            <h3 className="font-sans font-extrabold text-base text-[#006a37]">
              Fonds d'Entraide Étudiante
            </h3>
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
              Le Conseil d'Administration de l'AEEMCI à l'Université Peleforo Gon Coulibaly récolte des dons pour financer l'accompagnement des étudiants les plus vulnérables. Vos dons servent à :
            </p>
            
            <ul className="space-y-3">
              {[
                { title: "Kits de réussite académique", desc: "Achat de fournitures, polycopiés et photocopies de cours." },
                { title: "Fonds social d'urgence", desc: "Aide directe au logement ou aux frais de santé urgents." },
                { title: "Restauration collective", desc: "Soutien nutritionnel régulier pour les étudiants isolés." },
                { title: "Rénovation de la bibliothèque", desc: "Acquisition de livres universitaires physiques." }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-2.5 items-start">
                  <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-on-surface leading-tight">{item.title}</h4>
                    <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Campaign Gauge */}
            <div className="pt-4 border-t border-outline-variant/10 space-y-2">
              <div className="flex justify-between items-end text-xs font-bold">
                <span className="text-on-surface-variant">Campagne L2/L3 - 2026</span>
                <span className="text-primary">{percentage}% de l'objectif</span>
              </div>
              <div className="h-3 bg-surface-container rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-1000" 
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] font-bold">
                <span className="font-mono text-on-surface">{currentRaised.toLocaleString()} F CFA récoltés</span>
                <span className="text-on-surface-variant">Objectif: 1 000 000 F</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl bg-primary/5 border border-primary/20 flex gap-4 items-center">
            <Award className="w-10 h-10 text-primary shrink-0" />
            <div>
              <h4 className="text-xs font-black text-primary uppercase tracking-wider">Programme Compagnon du Savoir</h4>
              <p className="text-[11px] text-on-surface-variant leading-relaxed mt-1 font-medium">
                Pour chaque don effectué, vous gagnez de l'XP sur votre profil ! <strong className="text-primary font-bold">1 XP par tranche de 10 F CFA</strong> pour couronner votre esprit de partage.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: TRANSACTION SIMULATOR */}
        <div className="lg:col-span-7">
          <div className="glass-card p-6 rounded-2xl h-full flex flex-col justify-between">
            <AnimatePresence mode="wait">
              
              {isSuccess ? (
                /* SUCCESS SCREEN */
                <motion.div
                  key="success-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 space-y-5"
                >
                  <div className="w-16 h-16 bg-primary-container/20 text-primary rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <HeartHandshake className="w-9 h-9" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-sans font-extrabold text-lg text-primary">Merci pour votre soutien !</h3>
                    <p className="text-xs text-on-surface-variant max-w-md mx-auto leading-relaxed">
                      L'AEEMCI vous remercie infiniment pour votre don de <strong className="font-mono font-bold text-on-surface bg-surface-container px-2 py-0.5 rounded">{amount.toLocaleString()} F CFA</strong> effectué avec succès.
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider shadow-sm animate-pulse">
                    <Sparkles className="w-4 h-4 fill-yellow-600 text-yellow-600" />
                    <span>+{Math.floor(amount / 10)} XP Reçus</span>
                  </div>

                  <div className="pt-6 flex justify-center gap-3">
                    <button
                      onClick={() => setView('home')}
                      className="px-5 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-on-surface font-extrabold text-xs rounded-xl cursor-pointer transition-colors"
                    >
                      Retour à l'accueil
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-5 py-2.5 bg-primary hover:opacity-90 text-white font-extrabold text-xs rounded-xl cursor-pointer transition-all border-none"
                    >
                      Faire un autre don
                    </button>
                  </div>
                </motion.div>
              ) : showSimulatedOTP ? (
                /* SIMULATED PAYMENT DIALOG */
                <motion.form
                  key="otp-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleVerifyOTP}
                  className="space-y-6"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-primary/10 px-2.5 py-1 rounded">
                      Confirmation de paiement sécurisée
                    </span>
                    <h3 className="font-sans font-extrabold text-sm text-on-surface pt-2">
                      Saisissez le code PIN pour confirmer
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Un prélèvement de <strong className="font-mono text-on-surface">{amount.toLocaleString()} F CFA</strong> a été initié sur le numéro <strong className="font-mono text-on-surface">{phoneNumber}</strong> chez l'opérateur {operator.toUpperCase()}.
                    </p>
                  </div>

                  <div className="bg-[#fff9e6] border border-[#ffe099] rounded-xl p-4 space-y-1.5 text-xs text-amber-900 leading-relaxed">
                    <p className="font-bold">📱 Code de validation envoyé</p>
                    <p className="font-medium text-[11px] text-amber-800/95">
                      Pour des fins de simulation de notre plateforme universitaire, veuillez simplement saisir le code <strong className="font-mono font-bold text-amber-950 bg-white px-2 py-0.5 rounded shadow-sm border border-amber-200">1234</strong> pour mimer et valider le paiement.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 max-w-sm">
                    <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
                      Code à 4 chiffres
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      required
                      placeholder="Ex: 1234"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-center tracking-widest font-mono text-xl font-extrabold text-on-surface placeholder:text-outline/40 placeholder:text-sm"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-outline-variant/10">
                    <button
                      type="button"
                      onClick={() => setShowSimulatedOTP(false)}
                      className="flex-1 py-3 bg-neutral-100 hover:bg-neutral-200 text-on-surface font-bold text-xs rounded-xl cursor-pointer text-center"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-3 bg-primary hover:opacity-90 text-white font-bold text-xs rounded-xl cursor-pointer text-center border-none flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <span>Confirmer le transfert</span>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                /* DONATION FORM ENTRY */
                <form onSubmit={handleStartDonation} className="space-y-6">
                  
                  {/* Presets and Custom Amounts */}
                  <div className="space-y-3">
                    <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
                      <Coins className="w-4 h-4 text-primary" />
                      <span>Montant du don *</span>
                    </label>
                    
                    <div className="flex flex-wrap gap-2">
                      {PRESET_AMOUNTS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handlePresetSelect(preset)}
                          className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all duration-200 ${
                            amount === preset && !customAmount
                              ? 'bg-primary text-white shadow-sm'
                              : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                          }`}
                        >
                          {preset.toLocaleString()} F CFA
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col gap-1.5 pt-1">
                      <input
                        type="number"
                        placeholder="Autre montant libre (ex: 15000)"
                        value={customAmount}
                        onChange={handleCustomAmountChange}
                        className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-semibold text-on-surface placeholder:text-outline/65"
                      />
                    </div>
                  </div>

                  {/* Donor Info */}
                  <div className="space-y-3 pt-1">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
                        <User className="w-4 h-4 text-primary" />
                        <span>Votre Nom / Identifiant *</span>
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          id="anonymous-check"
                          type="checkbox"
                          checked={isAnonymous}
                          onChange={(e) => setIsAnonymous(e.target.checked)}
                          className="w-4 h-4 text-primary rounded cursor-pointer"
                        />
                        <label htmlFor="anonymous-check" className="text-[11px] font-bold text-on-surface-variant cursor-pointer select-none">
                          Don Anonyme
                        </label>
                      </div>
                    </div>

                    {!isAnonymous && (
                      <input
                        type="text"
                        required
                        placeholder="Votre nom complet (ex: Dr. Fofana)"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-semibold text-on-surface placeholder:text-outline/65"
                      />
                    )}
                  </div>

                  {/* Operator & Mobile Money Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
                        <Smartphone className="w-4 h-4 text-primary" />
                        <span>Opérateur Mobile Money *</span>
                      </label>
                      <select
                        value={operator}
                        onChange={(e) => setOperator(e.target.value)}
                        className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-bold text-on-surface cursor-pointer outline-none"
                      >
                        <option value="orange">Orange Money (CI)</option>
                        <option value="mtn">MTN MoMo (CI)</option>
                        <option value="moov">Moov Money (CI)</option>
                        <option value="wave">Wave (CI)</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
                        Numéro Mobile Money *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Ex: 07 08 09 10 11"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-semibold text-on-surface placeholder:text-outline/65"
                      />
                    </div>
                  </div>

                  {/* Support message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-primary" />
                      <span>Message de soutien (Optionnel)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Laissez un message d’encouragement pour la jeunesse étudiante..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-xl p-3 text-xs font-semibold text-on-surface placeholder:text-outline/65 resize-none"
                    />
                  </div>

                  {/* Submit Don Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-sm shadow-md hover:shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer select-none border-none mt-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Initiation en cours...</span>
                      </>
                    ) : (
                      <>
                        <Heart className="w-4 h-4 text-white fill-current" />
                        <span>Contribuer {amount > 0 ? `${amount.toLocaleString()} F CFA` : ''}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* WHY SUSTAIN BANNER */}
      <section className="glass-card rounded-2xl overflow-hidden flex flex-col md:flex-row items-center border border-outline-variant/20 shadow-sm">
        <div className="w-full md:w-1/3 h-44 relative overflow-hidden shrink-0">
          <img 
            alt="Support students solidarity" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBM2IWZQ04knWMJJPuIsGh__hVQerSgaMSCYPTzxu8U_pEJEEFvE0wiCeOIrpMhPPKJ835cTf3EiaMUb_emr7IVuHU1aQqGYSPZ2_KC_A7Asnhjq1KgeHwFASbP_cLmJwt69H1l-c0pmp_xzcHhhBaJg64BgCdDBovEW7sp6_cJFFid0eA4KXnXwune1Ov33JrmCEP5uqx_hPOUPOzkVpsTd9U57bDDT4YClSoM3nbk5bvWFS91QZAwPDpxMxI3zYz5s6l1Zmv55X0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
            <span className="text-white font-extrabold text-xs flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-[#89f9ab]" /> AEEMCI - Solidarité Actrice
            </span>
          </div>
        </div>
        <div className="p-6 flex-1 space-y-2">
          <h3 className="font-sans font-extrabold text-[#006a37] text-base">
            Quel est l'impact réel de votre contribution ?
          </h3>
          <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
            Nos actions à Korhogo dépendent de l’élan de générosité de la communauté. Chaque franc collecté est exclusivement alloué aux projets académiques et aux aides sociales gérés par nos bénévoles étudiants. Un bilan comptable détaillé est présenté chaque semestre d'activité en toute transparence.
          </p>
        </div>
      </section>
    </motion.div>
  );
}
