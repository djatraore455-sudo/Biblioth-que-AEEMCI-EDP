import { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  HelpCircle, 
  Award, 
  Zap, 
  Timer,
  ArrowRight,
  Globe,
  Sparkles,
  Trophy,
  History,
  RotateCcw,
  Coins,
  Scale,
  Brain,
  Binary,
  BookOpen,
  PenTool,
  Compass,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { QuizQuestion, Badge } from '../types';

interface QuizViewProps {
  points: number;
  addPoints: (pointsToAdd: number) => void;
}

// Subject definitions with design configurations
interface SubjectConfig {
  id: string;
  name: string;
  description: string;
  icon: any;
  colorClass: string;
  borderColorClass: string;
  bgLightClass: string;
  topics: string[];
}

const SUBJECTS: SubjectConfig[] = [
  {
    id: 'eco',
    name: 'Économie',
    description: 'Microéconomie, macroéconomie internationale & théories de régulation',
    icon: Coins,
    colorClass: 'text-emerald-700',
    borderColorClass: 'border-emerald-200 hover:border-emerald-500',
    bgLightClass: 'bg-emerald-50',
    topics: ['Lois de l\'offre/demande', 'Équilibre PIB', 'Théories financières']
  },
  {
    id: 'droit',
    name: 'Droit & Législation',
    description: 'Droit constitutionnel, droit de la famille & jurisprudence ivoirienne',
    icon: Scale,
    colorClass: 'text-indigo-700',
    borderColorClass: 'border-indigo-200 hover:border-indigo-500',
    bgLightClass: 'bg-indigo-50',
    topics: ['Hiérarchie des normes', 'Obligations civiles', 'Tribunal administratif']
  },
  {
    id: 'philo',
    name: 'Philosophie',
    description: 'Éthique classique, métaphysique rationaliste & épistémologie moderne',
    icon: Brain,
    colorClass: 'text-amber-700',
    borderColorClass: 'border-amber-200 hover:border-amber-500',
    bgLightClass: 'bg-amber-50',
    topics: ['Doute méthodique', 'Allégorie de la caverne', 'Morale kantienne']
  },
  {
    id: 'maths',
    name: 'Mathématiques',
    description: 'Algèbre linéaire, analyse infinitésimale & probabilités appliquées',
    icon: Binary,
    colorClass: 'text-purple-700',
    borderColorClass: 'border-purple-200 hover:border-purple-500',
    bgLightClass: 'bg-purple-50',
    topics: ['Dérivées & Intégrales', 'Variables aléatoires', 'Algèbre matricielle']
  },
  {
    id: 'anglais',
    name: 'Anglais Universitaire',
    description: 'Grammaire de spécialité, lexique professionnel & expression académique',
    icon: Globe,
    colorClass: 'text-sky-700',
    borderColorClass: 'border-sky-200 hover:border-sky-500',
    bgLightClass: 'bg-sky-50',
    topics: ['Present Perfect rules', 'Academic Vocabulary', 'Formal debates idioms']
  },
  {
    id: 'espagnol',
    name: 'Espagnol Académique',
    description: 'Grammaire comparative, conjonctif & syntaxe thématique',
    icon: BookOpen,
    colorClass: 'text-rose-700',
    borderColorClass: 'border-rose-200 hover:border-rose-500',
    bgLightClass: 'bg-rose-50',
    topics: ['Uso de Ser y Estar', 'Presente de subjuntivo', 'Conectores concesivos']
  },
  {
    id: 'arabe',
    name: 'Arabe Littéraire',
    description: 'Morphologie (Sarf), grammaire fondamentale (Nahw) & vocabulaire',
    icon: Sparkles,
    colorClass: 'text-teal-700',
    borderColorClass: 'border-teal-200 hover:border-teal-500',
    bgLightClass: 'bg-teal-50',
    topics: ['Vocabulaire académique', 'Al-Mubtada\' wa Al-Khabar', 'Ism Inna rules']
  },
  {
    id: 'francais',
    name: 'Français & Rédaction',
    description: 'Figures de style, sémantique structurale & méthodologie de la dissertation',
    icon: PenTool,
    colorClass: 'text-pink-700',
    borderColorClass: 'border-pink-200 hover:border-pink-500',
    bgLightClass: 'bg-pink-50',
    topics: ['Subjonctif d\'obligation', 'La litote & figures', 'Note de synthèse']
  },
  {
    id: 'culture',
    name: 'Culture Générale',
    description: 'Histoire de l\'UPGC, géographie du Poro & institutions de Côte d\'Ivoire',
    icon: Compass,
    colorClass: 'text-orange-700',
    borderColorClass: 'border-orange-200 hover:border-orange-500',
    bgLightClass: 'bg-orange-50',
    topics: ['Géographie régionale', 'Décrets d\'UPGC', 'Patrimoine de Fakaha']
  }
];

// Rich, structured question bank (L1, L2, L3) for all 9 subjects
const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ==================== ÉCONOMIE ====================
  {
    id: 'eco_l1_q1',
    subject: 'eco',
    level: 'L1',
    question: "Qu'étudie principalement la microéconomie ?",
    options: [
      "Le comportement des agents économiques individuels (ménages, entreprises)",
      "L'analyse globale des grands agrégats comme l'inflation et le PIB national",
      "La balance transactionnelle commerciale de l'Afrique de l'Ouest"
    ],
    correctOptionIndex: 0,
    explanation: "La microéconomie se focalise sur les décisions individuelles des ménages et des entreprises, tandis que la macroéconomie étudie la somme globale de ces activités."
  },
  {
    id: 'eco_l1_q2',
    subject: 'eco',
    level: 'L1',
    question: "Quelle force du marché tend à pousser les prix vers le haut en situation de pénurie ?",
    options: [
      "Une offre nettement supérieure à la demande",
      "Une demande excédentaire par rapport à l'offre disponible",
      "Le contrôle absolu des prix imposé par l'État"
    ],
    correctOptionIndex: 1,
    explanation: "Lorsque la demande dépasse l'offre, la concurrence entre acheteurs pousse naturellement les prix à la hausse."
  },
  {
    id: 'eco_l2_q1',
    subject: 'eco',
    level: 'L2',
    question: "En économie fermée avec État, quelle équation caractérise l'équilibre du PIB ?",
    options: [
      "Y = C + I + G (Consommation + Investissement + Dépenses publiques)",
      "Y = C + S - T (Consommation + Épargne - Impôts)",
      "Y = C + I + X - M (avec exportations et importations)"
    ],
    correctOptionIndex: 0,
    explanation: "Une économie fermée exclut l'extérieur. Ainsi, l'équilibre s'établit entre le PIB (Y) et la consommation (C), l'investissement (I) et les dépenses de l'État (G)."
  },
  {
    id: 'eco_l2_q2',
    subject: 'eco',
    level: 'L2',
    question: "Qu'est-ce que l'inflation par les coûts ?",
    options: [
      "Une baisse généralisée des prix causée par le progrès technique rapide",
      "Une hausse des prix liée à l'augmentation du prix des matières premières ou salaires",
      "Une réduction de la masse monétaire globale décidée par la Banque Centrale"
    ],
    correctOptionIndex: 1,
    explanation: "L'inflation par les coûts survient lorsque la hausse des facteurs de production oblige les firmes à relever leurs prix de vente."
  },
  {
    id: 'eco_l3_q1',
    subject: 'eco',
    level: 'L3',
    question: "Selon la théorie des jeux stratégiques, qu'est-ce qu'un équilibre de Nash ?",
    options: [
      "Un profil de décisions où aucun acteur ne regrette son choix sachant celui des autres",
      "Une situation parfaite d'égalité absolue des profits économiques",
      "Une régulation stricte des comportements par une instance supérieure d'arbitrage"
    ],
    correctOptionIndex: 0,
    explanation: "Dans un équilibre de Nash, personne ne souhaite modifier unilatéralement sa décision car elle représente sa meilleure réponse stratégique."
  },
  {
    id: 'eco_l3_q2',
    subject: 'eco',
    level: 'L3',
    question: "En macroéconomie fine, que décrit le mécanisme de la spirale déflationniste ?",
    options: [
      "La baisse continue des prix qui incite les agents à reporter leurs achats, freinant la production",
      "Une augmentation exponentielle de l'emploi tirée par l'innovation créatrice",
      "L'équilibrage budgétaire automatique grâce aux impôts proportionnels"
    ],
    correctOptionIndex: 0,
    explanation: "La déflation pousse à repousser la consommation (anticipant de futures baisses de prix), minant en retour la croissance et l'emploi."
  },

  // ==================== DROIT ====================
  {
    id: 'droit_l1_q1',
    subject: 'droit',
    level: 'L1',
    question: "Qu'est-ce que la Constitution d'un État démocratique ?",
    options: [
      "La norme suprême qui organise l'État et encadre les pouvoirs publics",
      "Un accord bilatéral de libre-échange avec les partenaires commerciaux",
      "Une charte interne réconciliant les forces syndicales locales"
    ],
    correctOptionIndex: 0,
    explanation: "Au sommet de la pyramide des normes, la Constitution régit l'entière validité de tout l'arsenal juridique et l'organisation de l'État."
  },
  {
    id: 'droit_l1_q2',
    subject: 'droit',
    level: 'L1',
    question: "Parmi les sources du droit, laquelle découle d'un usage répété et accepté ?",
    options: [
      "La loi écrite promulguée au Journal Officiel",
      "La coutume nationale ou locale",
      "La doctrine universitaire rédigée en notes"
    ],
    correctOptionIndex: 1,
    explanation: "La coutume est une pratique générale, constante et acquise qui acquiert force de loi silencieuse par l'adhésion populaire."
  },
  {
    id: 'droit_l2_q1',
    subject: 'droit',
    level: 'L2',
    question: "En droit ivoirien des obligations, quels sont les trois éléments constituant la responsabilité civile délictuelle ?",
    options: [
      "Un fait personnel justifiable, l'absence de contrat, et la constatation par commissaire",
      "Une faute (fait générateur), un préjudice mesurable (dommage), et un lien de causalité direct",
      "Une notification formelle, l'assistance obligatoire d'avocat, et le dépôt de caution"
    ],
    correctOptionIndex: 1,
    explanation: "Pour obtenir réparation sur l'article 1382, il faut impérativement démontrer la faute, le préjudice, et que ce préjudice découle bien de cette faute."
  },
  {
    id: 'droit_l2_q2',
    subject: 'droit',
    level: 'L2',
    question: "Qu'est-ce qu'une promesse unilatérale de vente en droit civil ?",
    options: [
      "Un contrat par lequel le promettant s'engage à vendre un bien à un bénéficiaire qui dispose d'une option",
      "Une simple publicité générale sans aucune force contraignante",
      "Un contrat commutatif où l'acheteur paie le prix total immédiatement"
    ],
    correctOptionIndex: 0,
    explanation: "Le vendeur s'oblige seul en réservant le bien, alors que l'acheteur conserve le libre droit d'exercer (lever) ou non l'option d'achat."
  },
  {
    id: 'droit_l3_q1',
    subject: 'droit',
    level: 'L3',
    question: "Quelle est la principale fonction protectrice dévolue au Tribunal Administratif ?",
    options: [
      "Sanctionner le non-respect des règles de copropriété résidentielle",
      "Trancher les litiges opposant les citoyens ou entreprises aux actes de l'administration publique",
      "Prendre en charge les contentieux financiers internationaux de l'État"
    ],
    correctOptionIndex: 1,
    explanation: "Le recours pour excès de pouvoir ou de plein contentieux administratif s'exerce devant la juridiction administrative pour censurer ou réparer les dérives publiques."
  },
  {
    id: 'droit_l3_q2',
    subject: 'droit',
    level: 'L3',
    question: "En matière d'arbitrage commercial international, qu'implique l'effet négatif du principe d'autonomie ?",
    options: [
      "La clause compromissoire survit même si le contrat principal est entaché de nullité",
      "Le tribunal étatique doit invalider d'office toute convention d'arbitrage",
      "L'arbitre perd tout droit d'examiner le litige si une partie conteste sa compétence"
    ],
    correctOptionIndex: 0,
    explanation: "L'autonomie de la clause compromissoire garantit que l'invalidation du contrat d'affaires ne détruit pas la convention d'arbitrage elle-même."
  },

  // ==================== PHILOSOPHIE ====================
  {
    id: 'philo_l1_q1',
    subject: 'philo',
    level: 'L1',
    question: "Quelle célèbre maxime de René Descartes fonde le socle rationaliste moderne ?",
    options: [
      "L'homme naît libre, alors que partout il est dans les fers",
      "Je pense, donc je suis (Cogito, ergo sum)",
      "L'existence précède l'essence de toute créature"
    ],
    correctOptionIndex: 1,
    explanation: "Le cogito cartésien est le point d'appui irréfutable résistant à l'épreuve du doute méthodique universel."
  },
  {
    id: 'philo_l1_q2',
    subject: 'philo',
    level: 'L1',
    question: "Qui est Socrate dans l'histoire de la philosophie classique ?",
    options: [
      "Le fondateur de l'Académie d'Athènes et rédacteur de la République",
      "Un penseur de rue qui n'a rien écrit, privilégiant le dialogue accoucheur d'âmes (maïeutique)",
      "Le précepteur direct de l'empereur romain Marc Aurèle"
    ],
    correctOptionIndex: 1,
    explanation: "Socrate questionnait ses concitoyens pour éveiller leur esprit critique à travers la maïeutique, sans laisser d'écrits personnels."
  },
  {
    id: 'philo_l2_q1',
    subject: 'philo',
    level: 'L2',
    question: "Dans l'allégorie de la caverne de Platon, que symbolisent les ombres projetées au mur ?",
    options: [
      "Les vérités mathématiques et cosmiques fondamentales",
      "Les illusions sensorielles et l'ignorance confondues avec la réalité objective",
      "Les lois protectrices de la République démocratique"
    ],
    correctOptionIndex: 1,
    explanation: "Pour Platon, le monde sensible est un reflet flou, tandis que la véritable lumière rationnelle réside dans le monde spirituel intelligible."
  },
  {
    id: 'philo_l2_q2',
    subject: 'philo',
    level: 'L2',
    question: "En philosophie morale, qu'affirme le courant utilitariste de Jeremy Bentham ?",
    options: [
      "Qu'une action est bonne si elle maximise le bonheur global du plus grand nombre d'individus",
      "Que tout acte doit respecter formellement des interdits religieux d'époque",
      "La nécessité pour chaque homme de vivre en se coupant de la vie politique"
    ],
    correctOptionIndex: 0,
    explanation: "L'utilitarisme évalue l'éthique d'un acte à l'aune de ses conséquences pragmatiques sur la maximisation de l'utilité publique."
  },
  {
    id: 'philo_l3_q1',
    subject: 'philo',
    level: 'L3',
    question: "Qu'est-ce que l'impératif catégorique défini par Emmanuel Kant ?",
    options: [
      "Un ordre divin d'application théologique absolue",
      "Un arbitrage logique permettant de classer les axiomes mathématiques",
      "Une loi morale inconditionnelle, universalisable et désintéressée qu'il convient de suivre par pur devoir"
    ],
    correctOptionIndex: 2,
    explanation: "Kant formule le principe d'agir de telle sorte que la maxime de notre acte puisse être érigée en loi morale universelle."
  },
  {
    id: 'philo_l3_q2',
    subject: 'philo',
    level: 'L3',
    question: "Quelle position caractérise l'existentialisme de Jean-Paul Sartre ?",
    options: [
      "La croyance que le destin spirituel de chaque humain est programmé à la naissance",
      "L'affirmation que 'l'existence précède l'essence' : l'homme se définit par ses actes et choix en toute liberté",
      "La soumission absolue des désirs personnels aux nécessités économiques de l'État"
    ],
    correctOptionIndex: 1,
    explanation: "Sartre soutient que l'homme est condamné à être libre, n'ayant pas d'essence prédéfinie; il est l'artisan de sa propre vie."
  },

  // ==================== MATHÉMATIQUES ====================
  {
    id: 'maths_l1_q1',
    subject: 'maths',
    level: 'L1',
    question: "Quelle est la dérivée de la fonction polynomiale f(x) = 3x² + 5x - 7 ?",
    options: [
      "f'(x) = 6x + 5",
      "f'(x) = 3x + 5",
      "f'(x) = 6x² + 5x"
    ],
    correctOptionIndex: 0,
    explanation: "La dérivation de x² donne 2x, d'où 3(2x) = 6x, tandis que la dérivée du terme linéaire 5x est 5."
  },
  {
    id: 'maths_l1_q2',
    subject: 'maths',
    level: 'L1',
    question: "Combien vaut la limite de (1/x) lorsque x tend vers plus l'infini ?",
    options: [
      "Zéro (0)",
      "Plus l'infini (+∞)",
      "La limite n'existe pas"
    ],
    correctOptionIndex: 0,
    explanation: "Diviser une constante fixe par une valeur tendant vers l'infini donne un quotient infiniment petit qui s'approche de zéro."
  },
  {
    id: 'maths_l2_q1',
    subject: 'maths',
    level: 'L2',
    question: "Si deux événements probabilistes A et B sont parfaitement indépendants, quelle formule est vérifiée ?",
    options: [
      "P(A ∩ B) = P(A) + P(B) - P(A ∪ B)",
      "P(A ∩ B) = P(A) * P(B)",
      "P(A | B) = P(B)"
    ],
    correctOptionIndex: 1,
    explanation: "L'indépendance de deux événements implique que la survenance de l'un n'affecte pas l'autre, se traduisant par la multiplication pure de leurs probabilités."
  },
  {
    id: 'maths_l2_q2',
    subject: 'maths',
    level: 'L2',
    question: "Qu'est-ce que l'espérance mathématique d'une variable aléatoire discrète X ?",
    options: [
      "La valeur la plus élevée que peut prendre la variable au cours du tirage",
      "La moyenne arithmétique de ses valeurs pondérées par leurs probabilités de survenance",
      "La différence quadratique moyenne par rapport à la médiane"
    ],
    correctOptionIndex: 1,
    explanation: "L'espérance E(X) est la somme de x_i * P(X = x_i), soit le résultat moyen de l'expérience sur un grand nombre d'itérations."
  },
  {
    id: 'maths_l3_q1',
    subject: 'maths',
    level: 'L3',
    question: "Quelle condition analytique assure d'une matrice carrée A d'ordre n qu'elle est inversible ?",
    options: [
      "Son déterminant doit être strictement égal à zéro (det A = 0)",
      "Son déterminant doit être différent de zéro (det A ≠ 0)",
      "Tous ses coefficients hors de la diagonale doivent être positifs"
    ],
    correctOptionIndex: 1,
    explanation: "Une matrice carrée A admet une inverse si et seulement si ses vecteurs colonnes forment une base libre de l'espace, ce qui équivaut à un déterminant non nul."
  },
  {
    id: 'maths_l3_q2',
    subject: 'maths',
    level: 'L3',
    question: "Que garantit le théorème spectral pour une matrice carrée réelle ?",
    options: [
      "Toute matrice symétrique réelle est diagonalisable dans une base orthonormée de vecteurs propres",
      "Toute matrice complexe a un déterminant nul",
      "Les coefficients de la matrice inverse sont toujours entiers"
    ],
    correctOptionIndex: 0,
    explanation: "Le théorème spectral est un pilier de l'algèbre. Il affirme la diagonalisation propre et harmonieuse des matrices symétriques réelles."
  },

  // ==================== ANGLAIS ====================
  {
    id: 'anglais_l1_q1',
    subject: 'anglais',
    level: 'L1',
    question: "Choose the correct continuous form: We ________ studying at UPGC University since last semester.",
    options: [
      "have been",
      "are",
      "have"
    ],
    correctOptionIndex: 0,
    explanation: "We use the Present Perfect Continuous ('have been' + verbing) to describe an action that started in the past and continues in the present."
  },
  {
    id: 'anglais_l1_q2',
    subject: 'anglais',
    level: 'L1',
    question: "Select the correct plural form of the academic word 'Analysis':",
    options: [
      "Analyses",
      "Analysises",
      "Analysies"
    ],
    correctOptionIndex: 0,
    explanation: "Words of Greek origin ending in '-is' take a plural form ending in '-es' (e.g., basis -> bases, hypothesis -> hypotheses)."
  },
  {
    id: 'anglais_l2_q1',
    subject: 'anglais',
    level: 'L2',
    question: "Identify the word that means: 'To delay or postpone an official academic meeting until a later date'.",
    options: [
      "To adjourn",
      "To promote",
      "To schedule"
    ],
    correctOptionIndex: 0,
    explanation: "'Adjourn' means to put off or break off a meeting with the intention of resuming it later."
  },
  {
    id: 'anglais_l2_q2',
    subject: 'anglais',
    level: 'L2',
    question: "Complete: If the library ________ more books, we would have done more thorough research.",
    options: [
      "had had",
      "has",
      "would have"
    ],
    correctOptionIndex: 0,
    explanation: "This is a third conditional sentence expressing a past regret. The structure is 'If + Past Perfect (had had), ... would + present perfect/conditional'."
  },
  {
    id: 'anglais_l3_q1',
    subject: 'anglais',
    level: 'L3',
    question: "What does the expression 'To play devil's advocate' imply in academic seminars ?",
    options: [
      "To present an opposing arguments for the sake of structured debate and logic checking",
      "To defend an unethical code or support a corrupt board member",
      "To boycott all public lectures and refuse group presentations"
    ],
    correctOptionIndex: 0,
    explanation: "Playing devil's advocate means expressing a dissenting viewpoint purely to thoroughly test the validity of the dominant argument."
  },
  {
    id: 'anglais_l3_q2',
    subject: 'anglais',
    level: 'L3',
    question: "Choose the word expressing a highly subtle nuance: The research paper contains some ________ errors that are hard to spot.",
    options: [
      "subtle (subtiles / peu visibles)",
      "obvious (évidentes)",
      "shallow (superficielles)"
    ],
    correctOptionIndex: 0,
    explanation: "'Subtle' defines tiny, delicate, or elusive details that escape superficial reading or scanning."
  },

  // ==================== ESPAGNOL ====================
  {
    id: 'espagnol_l1_q1',
    subject: 'espagnol',
    level: 'L1',
    question: "Completa la frase con el verbo SER: Ellos ________ de la hermosa ciudad de Korhogo.",
    options: [
      "son (procedencia / origen estable)",
      "están (ubicación circunstancial)",
      "tienen (posesión de bienes)"
    ],
    correctOptionIndex: 0,
    explanation: "El verbo 'SER' se utiliza de manera estable para establecer el origen o procedencia de las personas."
  },
  {
    id: 'espagnol_l1_q2',
    subject: 'espagnol',
    level: 'L1',
    question: "Indica el pronombre posesivo correcto: 'Es ________ libro, yo lo compré ayer.'",
    options: [
      "mi",
      "me",
      "mis"
    ],
    correctOptionIndex: 0,
    explanation: "'Mi' es el adjetivo posesivo singular que determina al sustantivo masculino 'libro'."
  },
  {
    id: 'espagnol_l2_q1',
    subject: 'espagnol',
    level: 'L2',
    question: "Elige la forma de subjuntivo adecuada: 'Es necesario que nosotros ________ la tarea hoy.'",
    options: [
      "estudiemos",
      "estudiamos",
      "estudiaremos"
    ],
    correctOptionIndex: 0,
    explanation: "Las oraciones impersonales con 'es necesario que' requieren usar subjuntivo para denotar obligatoriedad."
  },
  {
    id: 'espagnol_l2_q2',
    subject: 'espagnol',
    level: 'L2',
    question: "¿Cuál es el tiempo verbal en: 'Si yo tuviera más tiempo de estudio, viajaría a Fakaha' ?",
    options: [
      "Pretérito imperfecto de subjuntivo en la hipótesis",
      "Presente de indicativo con imperativo condicional",
      "Pretérito indefinido con gerundio progresivo"
    ],
    correctOptionIndex: 0,
    explanation: "'Tuviera' es la forma del imperfecto de subjuntivo para estructurar hipótesis improbables o irreales."
  },
  {
    id: 'espagnol_l3_q1',
    subject: 'espagnol',
    level: 'L3',
    question: "Indica el conector adecuado para expresar concesión en nivel formal: ________ las dificultades, los estudiantes alcanzaron la excelencia.",
    options: [
      "A pesar de (Concesión)",
      "Por consiguiente (Consecutivo)",
      "Además de (Adición de ideas)"
    ],
    correctOptionIndex: 0,
    explanation: "'A pesar de' es la locución prepositiva por excelencia en español para articular una condición de concesión."
  },
  {
    id: 'espagnol_l3_q2',
    subject: 'espagnol',
    level: 'L3',
    question: "Completa formalmente: 'El decano insistió en que los alumnos ________ puntualidad.'",
    options: [
      "mantuvieran (subjuntivo pasado)",
      "mantienen (indicativo presente)",
      "mantendrán (futuro condicional)"
    ],
    correctOptionIndex: 0,
    explanation: "La insistencia en el pasado ('insistió en que') exige concordancia temporal con el imperfecto de subjuntivo."
  },

  // ==================== ARABE ====================
  {
    id: 'arabe_l1_q1',
    subject: 'arabe',
    level: 'L1',
    question: "Comment traduit-on au nominatif l'expression 'Le savoir' en langue arabe ?",
    options: [
      "العِلْمُ (Al-'Ilm)",
      "القَلَمُ (Al-Qalam)",
      "الوَرَقَةُ (Al-Waraqah)"
    ],
    correctOptionIndex: 0,
    explanation: "'Al-'Ilm' correspond exactement au savoir ou à la science en arabe littéraire."
  },
  {
    id: 'arabe_l1_q2',
    subject: 'arabe',
    level: 'L1',
    question: "Quel terme arabe désigne la 'Fiche d'Étude' ou le 'Cahier de notes' ?",
    options: [
      "كُرَّاسَةُ مُلَاحَظَاتٍ (Kurraasatu Mulaahadaatin)",
      "مَطْعَمٌ (Mat'am)",
      "سَيَّارَةٌ (Sayyaarah)"
    ],
    correctOptionIndex: 0,
    explanation: "Kurraasa désigne historiquement le cahier de cours ou le fascicule d'apprentissage."
  },
  {
    id: 'arabe_l2_q1',
    subject: 'arabe',
    level: 'L2',
    question: "Dans la grammaire arabe standard (النحو), qu'est-ce que 'المبتدأ والخبر' (Al-Mubtada' wa Al-Khabar) ?",
    options: [
      "Le sujet de départ et l'attribut d'information d'une phrase nominale",
      "Le verbe principal transitoire et son complément circonstanciel",
      "L'accord obligatoire entre le pronom suffixe et le sujet physique"
    ],
    correctOptionIndex: 0,
    explanation: "La phrase nominale arabe commence par un substantif nominatif, le 'Mubtada', suivi d'un élément d'apport sémantique, le 'Khabar'."
  },
  {
    id: 'arabe_l2_q2',
    subject: 'arabe',
    level: 'L2',
    question: "Quelle marque de voyelle finale caractérise généralement un nom au nominatif (المرفوع) ?",
    options: [
      "La Dammah (ـُ / ــٌ)",
      "La Fathah (ـَ / ــً)",
      "La Kasrah (ـِ / ــٍ)"
    ],
    correctOptionIndex: 0,
    explanation: "La Dammah constitue la déclinaison des noms au nominatif (Marfoo'), tandis que la Fathah est pour l'accusatif et la Kasrah pour le génitif."
  },
  {
    id: 'arabe_l3_q1',
    subject: 'arabe',
    level: 'L3',
    question: "Quel changement syntaxique majeur opère la particule d'affirmation 'إِنَّ' (Inna) lorsqu'elle entre dans une phrase nominale ?",
    options: [
      "Elle passe le Mubtada' à l'accusatif (Mansoub - Fathah) et laisse le Khabar au nominatif (Marfoo' - Dammah)",
      "Elle met les deux éléments Mubtada' et Khabar au génitif (Majroor)",
      "Elle transforme instantanément la phrase nominale en phrase verbale passive"
    ],
    correctOptionIndex: 0,
    explanation: "Inna et ses consoeurs ('Inna wa Akhawaatuha') sont des modificateurs nominaux qui agissent directement sur la déclinaison du sujet initial."
  },
  {
    id: 'arabe_l3_q2',
    subject: 'arabe',
    level: 'L3',
    question: "En morphologie (Sarf), sur quel schème verbal (Wazn) est construit le participe actif d'un verbe trilatère simple comme كَتَبَ (Kataba) ?",
    options: [
      "Schème فَاعِل (Faa'il) comme كَاتِب (Kaatib - écrivain)",
      "Schème مَفْعُول (Maf'ool) comme مَكْتُوب (Maktoob - écrit)",
      "Schème مُفْتَعِل (Mufta'il) comme مُكْتَتِب (Muktajib)"
    ],
    correctOptionIndex: 0,
    explanation: "Le participe actif du verbe trilatère de base suit fidèlement le schème d'agent 'Faa'il'."
  },

  // ==================== FRANÇAIS ====================
  {
    id: 'francais_l1_q1',
    subject: 'francais',
    level: 'L1',
    question: "Choisissez la bonne conjugaison : 'Bien qu'elle ________ fatiguée, elle continue de réviser.'",
    options: [
      "soit (Subjonctif après conjonction d'opposition)",
      "est (Indicatif présent)",
      "sera (Futur simple)"
    ],
    correctOptionIndex: 0,
    explanation: "La conjonction 'bien que' exige de façon rigoureuse l'emploi du subjonctif pour formuler la concession."
  },
  {
    id: 'francais_l1_q2',
    subject: 'francais',
    level: 'L1',
    question: "Qui est l'auteur célèbre du roman 'L'Aventure ambiguë' racontant le choc de l'école occidentale ?",
    options: [
      "Cheikh Hamidou Kane",
      "Bernard Dadié (ivoirien)",
      "Ahmadou Kourouma"
    ],
    correctOptionIndex: 0,
    explanation: "L'Aventure ambiguë, chef d'oeuvre de Cheikh Hamidou Kane, explore le dilemme métaphysique de la scolarisation coloniale."
  },
  {
    id: 'francais_l2_q1',
    subject: 'francais',
    level: 'L2',
    question: "Qu'est-ce qu'une litote, figure de style noble de l'expression littéraire ?",
    options: [
      "Dire le moins pour suggérer le plus, à travers une formulation atténuée (ex : 'Ce travail n'est pas mal')",
      "Associer deux termes totalement contradictoires au sein du même groupe nominal (oxymore)",
      "Répéter de façon inutile un pléonasme grossier"
    ],
    correctOptionIndex: 0,
    explanation: "La litote est une figure de raffinement classique qui permet d'insister avec force par négation du contraire."
  },
  {
    id: 'francais_l2_q2',
    subject: 'francais',
    level: 'L2',
    question: "Qu'est-ce qu'un anacoluthe dans la construction d'une phrase ?",
    options: [
      "Une rupture volontaire ou involontaire de la construction syntaxique de la phrase",
      "Une figure consistant à masquer les gros mots par des bruits de censure",
      "Un accord grammatical parfait en genre et en nombre"
    ],
    correctOptionIndex: 0,
    explanation: "L'anacoluthe perturbe la syntaxe classique pour dynamiser le style (ex: 'Arrivé à Korhogo, le climat me surprit')."
  },
  {
    id: 'francais_l3_q1',
    subject: 'francais',
    level: 'L3',
    question: "Dans une synthèse de documents universitaire, quelle est la règle absolue en ce qui concerne la subjectivité ?",
    options: [
      "L'objectivité et l'impartialité totales : aucune idée externe ni opinion subjective ne doit être ajoutée",
      "Le rédacteur doit systématiquement clamer ses choix partisans dès l'accroche",
      "Prendre vigoureusement position pour ou contre un des auteurs du corpus"
    ],
    correctOptionIndex: 0,
    explanation: "L'exercice académique de la synthèse de dossier rejette tout apport extérieur ou jugement critique personnel de la part du candidat."
  },
  {
    id: 'francais_l3_q2',
    subject: 'francais',
    level: 'L3',
    question: "Quelle est la définition exacte du mot 'Sémantique' dans les études de lettres ?",
    options: [
      "L'étude scientifique des significations et du sens des mots et propositions",
      "L'étude de l'origine historique des termes (étymologie)",
      "L'ensemble des codes régissant l'accord des participes passés"
    ],
    correctOptionIndex: 0,
    explanation: "La sémantique se consacre exclusivement à la construction du sens linguistique, différant de la syntaxe et de la phonétique."
  },

  // ==================== CULTURE GÉNÉRALE ====================
  {
    id: 'culture_l1_q1',
    subject: 'culture',
    level: 'L1',
    question: "Dans quelle région septentrionale de Côte d'Ivoire se situe l'Université UPGC ?",
    options: [
      "La région forestière du Cavally",
      "La région administrative de la Nawa",
      "La région du Poro (dont Korhogo est le chef-lieu)"
    ],
    correctOptionIndex: 2,
    explanation: "L'Université de Korhogo rayonne sur toute la région du Poro et s'intègre harmonieusement dans ce grand pôle de culture."
  },
  {
    id: 'culture_l1_q2',
    subject: 'culture',
    level: 'L1',
    question: "Quelle est la signification de l'acronyme étudiant 'AEEMCI' ?",
    options: [
      "Association des Élèves et Étudiants Musulmans en Côte d'Ivoire",
      "Alliance Énergétique des Écoles Modernes de Côte d'Ivoire",
      "Amicale des Enseignants et Éducateurs Missionnaires de Côte d'Ivoire"
    ],
    correctOptionIndex: 0,
    explanation: "L'AEEMCI est une association nationale ivoirienne œuvrant pour l'alliance de la réussite universitaire et de l'éthique spirituelle."
  },
  {
    id: 'culture_l2_q1',
    subject: 'culture',
    level: 'L2',
    question: "En quelle année l'Université de Korhogo a-t-elle été officiellement érigée en université de plein exercice ?",
    options: [
      "Le 12 juillet 2012, par décret présidentiel de décentralisation universitaire",
      "En janvier 2005, suite au contrat de concession privée",
      "En octobre 2021, à l'inauguration de la route du Nord"
    ],
    correctOptionIndex: 0,
    explanation: "L'Université Peleforo Gon Coulibaly (UPGC) a été instituée par le décret historique n° 2012-985 du 12 juillet 2012."
  },
  {
    id: 'culture_l2_q2',
    subject: 'culture',
    level: 'L2',
    question: "Qui était le patriarche Peleforo Gon Coulibaly, dont l'UPGC porte fièrement le nom ?",
    options: [
      "Le premier ministre de l'éducation nationale en 1960",
      "Un chef traditionnel charismatique sénoufo, allié historique d'Houphouët-Boigny et pionnier de la Côte d'Ivoire",
      "Le recteur de l'Université Nationale d'Abidjan sous la direction du premier pôle"
    ],
    correctOptionIndex: 1,
    explanation: "Peleforo Gon Coulibaly, figure centenaire illustre, a joué un rôle d'arbitre et de bâtisseur indispensable à l'unité de la Côte d'Ivoire."
  },
  {
    id: 'culture_l3_q1',
    subject: 'culture',
    level: 'L3',
    question: "Quel artisanat mondialement connu originaire du village de Fakaha près de Korhogo a eu l'honneur d'inspirer Pablo Picasso ?",
    options: [
      "Le tissage et la peinture végétale des toiles de coton (toiles de Fakaha)",
      "La fonderie de bronze à cire perdue de style sénoufo",
      "La poterie en argile cuite à la terre rouge"
    ],
    correctOptionIndex: 0,
    explanation: "Fakaha est renommé pour ses toiles peintes avec des pigments naturels représentant des symboles mystiques et d'animaux totem."
  },
  {
    id: 'culture_l3_q2',
    subject: 'culture',
    level: 'L3',
    question: "Parmi ces parcs nationaux ivoiriens, lequel se situe en bordure du Nord et est classé au patrimoine mondial spécial de l'UNESCO ?",
    options: [
      "Le Parc National de la Comoé (très riche en biodiversité de savane)",
      "Le Parc National d'Azagny dans les lagunes côtières",
      "Le Parc National du mont Sangbé"
    ],
    correctOptionIndex: 0,
    explanation: "Le Parc National de la Comoé figure au patrimoine mondial pour la préservation exceptionnelle de ses habitats de savanes herbeuses et de forêts-galeries."
  }
];

export default function QuizView({ points, addPoints }: QuizViewProps) {
  // Configuration State
  const [gameState, setGameState] = useState<'setup' | 'playing' | 'results'>('setup');
  const [selectedLevel, setSelectedLevel] = useState<'L1' | 'L2' | 'L3'>('L1');
  const [selectedSubject, setSelectedSubject] = useState<SubjectConfig | null>(null);

  // Gameplay State
  const [filteredQuestions, setFilteredQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswerIdx, setUserAnswerIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(35);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(1);
  const [earnedXP, setEarnedXP] = useState(0);

  // Timer Effect
  useEffect(() => {
    if (gameState !== 'playing' || isAnswered) return;

    if (timeLeft <= 0) {
      // Auto submit incorrect when time is up
      handleOptionClick(-1);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, gameState, isAnswered]);

  // Init and filter questions for chosen subject/level
  const selectSubjectAndStart = (subject: SubjectConfig) => {
    const matched = QUIZ_QUESTIONS.filter(
      q => q.subject === subject.id && q.level === selectedLevel
    );

    // Fallback security in case index goes wrong
    if (matched.length === 0) {
      alert("Ce module d'évaluation ne possède pas de questions enregistrées pour ce niveau.");
      return;
    }

    setSelectedSubject(subject);
    setFilteredQuestions(matched);
    setGameState('playing');
    setCurrentIdx(0);
    setUserAnswerIdx(null);
    setIsAnswered(false);
    setTimeLeft(35);
    setScore(0);
    setStreak(1);
    setEarnedXP(0);
  };

  const handleOptionClick = (optionIdx: number) => {
    if (isAnswered) return;

    setUserAnswerIdx(optionIdx);
    setIsAnswered(true);

    const question = filteredQuestions[currentIdx];
    const isCorrect = optionIdx === question.correctOptionIndex;

    if (isCorrect) {
      const multiplier = streak;
      const basePoints = 150;
      const addedPoints = basePoints * multiplier;
      
      setScore(score + addedPoints);
      setStreak(streak + 1);
      setEarnedXP(earnedXP + addedPoints);
      addPoints(addedPoints);
    } else {
      setStreak(1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx < filteredQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setUserAnswerIdx(null);
      setIsAnswered(false);
      setTimeLeft(35);
    } else {
      setGameState('results');
    }
  };

  const activeQuestion = filteredQuestions[currentIdx];
  const progressPercent = filteredQuestions.length > 0 
    ? ((currentIdx + 1) / filteredQuestions.length) * 100 
    : 0;

  // Achievement Badges
  const badges: Badge[] = [
    { id: 'b1', name: 'Esprit Méthodique', icon: '🧠', unlocked: points >= 1000, description: 'Accumulez 1000 points universitaires globaux' },
    { id: 'b2', name: 'Savant Émérite', icon: '🎖️', unlocked: streak > 2, description: 'Atteignez un combo d\'étude x2 correct sur votre quiz' },
    { id: 'b3', name: 'Majesté d\'UPGC', icon: '👑', unlocked: points >= 5000, description: 'Démontrez une souveraineté totale du savoir académique' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto space-y-10 pb-12 animate-fade-in"
      id="quiz-view-root"
    >
      <AnimatePresence mode="wait">
        
        {gameState === 'setup' && (
          /* CONFIGURATION MODE & SUBJECTS DASHBOARD */
          <motion.div
            key="setup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Header Title */}
            <div className="text-center space-y-3">
              <span className="text-[10px] font-black tracking-widest text-[#006a37] uppercase bg-[#006a37]/10 px-3 py-1 rounded-full">
                Savoir & Évaluation Universitaire
              </span>
              <h2 className="font-sans font-extrabold text-2xl md:text-3xl text-on-surface">
                Quel module souhaitez-vous évaluer ?
              </h2>
              <p className="text-xs text-on-surface-variant max-w-lg mx-auto leading-relaxed font-medium">
                Choisissez votre niveau puis sélectionnez un sous-bloc d'enseignement pour évaluer rigoureusement vos compétences.
              </p>
            </div>

            {/* Level selection block */}
            <div className="max-w-md mx-auto bg-surface-container p-1.5 rounded-2xl flex border border-outline-variant/10 shadow-sm">
              {[
                { id: 'L1', label: 'Licence 1 (L1)', sub: 'Bases' },
                { id: 'L2', label: 'Licence 2 (L2)', sub: 'Intermédiaire' },
                { id: 'L3', label: 'Licence 3 (L3)', sub: 'Avancé' }
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setSelectedLevel(lvl.id as any)}
                  className={`flex-1 py-3 px-2 rounded-xl text-center cursor-pointer transition-all ${
                    selectedLevel === lvl.id
                      ? 'bg-primary text-white shadow-md'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <p className="text-xs font-extrabold leading-none">{lvl.label}</p>
                  <p className={`text-[9px] font-bold mt-1 ${selectedLevel === lvl.id ? 'text-white/80' : 'text-on-surface-variant/70'}`}>
                    {lvl.sub}
                  </p>
                </button>
              ))}
            </div>

            {/* Subject grid cards */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
                <h3 className="font-sans font-extrabold text-sm text-on-surface uppercase tracking-wider">
                  Modules d'études disponibles ({selectedLevel})
                </h3>
                <span className="text-[10px] text-primary bg-primary/10 px-2.5 py-0.5 rounded-full font-bold">
                  2 Questions / Test
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {SUBJECTS.map((subj) => {
                  const IconComp = subj.icon;
                  return (
                    <motion.div
                      key={subj.id}
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      onClick={() => selectSubjectAndStart(subj)}
                      className={`glass-card p-5 rounded-2xl border ${subj.borderColorClass} cursor-pointer transition-all flex flex-col justify-between hover:shadow-md h-56`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl ${subj.bgLightClass} ${subj.colorClass} flex items-center justify-center shrink-0 shadow-sm`}>
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-sans font-extrabold text-sm text-on-surface">
                              {subj.name}
                            </h4>
                            <span className="text-[9px] text-on-surface-variant/80 font-black uppercase tracking-wider">
                              {selectedLevel} • UPGC KORHOGO
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2 font-medium">
                          {subj.description}
                        </p>
                      </div>

                      <div className="space-y-2 border-t border-outline-variant/10 pt-3">
                        <div className="flex flex-wrap gap-1">
                          {subj.topics.slice(0, 2).map((top, idx) => (
                            <span key={idx} className="text-[9px] font-bold bg-surface-container-high px-2 py-0.5 rounded text-on-surface-variant">
                              {top}
                            </span>
                          ))}
                          {subj.topics.length > 2 && (
                            <span className="text-[9px] font-bold text-primary px-1.5 py-0.5">
                              +{subj.topics.length - 2}
                            </span>
                          )}
                        </div>

                        <div className="flex justify-between items-center text-[10px] pt-1">
                          <span className="font-medium text-on-surface-variant group-hover:text-primary transition-colors">
                            Lancer l'évaluation
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-outline group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {gameState === 'playing' && (
          /* PLAYING MODE */
          <motion.div
            key="playing"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* HUD Status Header */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 px-1">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setGameState('setup')}
                      className="p-1 px-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant font-bold text-[11px] cursor-pointer flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      <span>Quitter</span>
                    </button>
                    <span className="font-sans font-black text-[10px] text-primary uppercase tracking-widest bg-primary/10 px-2.5 py-1 rounded">
                      {selectedSubject?.name} — {selectedLevel}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-on-surface-variant">
                    Question {currentIdx + 1} sur {filteredQuestions.length}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1 rounded-full text-xs font-extrabold shadow-sm">
                      <Zap className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600 animate-pulse" />
                      <span>Combo: x{streak}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-surface-container-high text-on-surface px-3 py-1 rounded-full text-xs font-semibold">
                      <Timer className="w-3.5 h-3.5 text-on-surface-variant shrink-0" />
                      <span className={`${timeLeft <= 5 ? 'text-error animate-pulse font-black' : ''}`}>
                        {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="sm:text-right border-l sm:border-l-0 sm:border-r border-outline-variant/20 pl-4 sm:pl-0 sm:pr-4">
                  <span className="font-mono text-3xl font-black text-primary block leading-none">
                    {score}
                  </span>
                  <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-wider block mt-1">
                    Points du Test
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden shadow-inner">
                <div
                  className="h-full bg-primary transition-all duration-300 shadow-md shadow-primary/20"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden space-y-6 border border-outline-variant/10">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-primary" />
              <h3 className="font-sans font-extrabold text-base md:text-xl text-on-surface leading-snug">
                {activeQuestion.question}
              </h3>

              <div className="flex flex-col gap-3">
                {activeQuestion.options.map((option, idx) => {
                  let btnStyle = 'border-outline-variant hover:border-primary hover:bg-primary/5';
                  let iconTag = String.fromCharCode(65 + idx); // A, B, C...
                  
                  if (isAnswered) {
                    if (idx === activeQuestion.correctOptionIndex) {
                      btnStyle = 'border-emerald-500 bg-emerald-50/50 text-emerald-950 font-bold';
                    } else if (idx === userAnswerIdx) {
                      btnStyle = 'border-red-400 bg-red-50 text-red-950';
                    } else {
                      btnStyle = 'opacity-50 border-outline-variant/40';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleOptionClick(idx)}
                      className={`group flex items-center gap-4 p-4 rounded-xl border text-left transition-all text-sm font-semibold select-none cursor-pointer ${btnStyle}`}
                    >
                      <span className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
                        isAnswered && idx === activeQuestion.correctOptionIndex 
                          ? 'bg-emerald-600 border-emerald-600 text-white' 
                          : isAnswered && idx === userAnswerIdx
                          ? 'bg-red-500 border-red-500 text-white'
                          : 'border-outline-variant group-hover:border-primary group-hover:text-primary bg-white'
                      }`}>
                        {iconTag}
                      </span>
                      <span className="text-on-surface">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Toast response message panel */}
              {isAnswered && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between ${
                    userAnswerIdx === activeQuestion.correctOptionIndex
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-red-50 border-red-200 text-red-950'
                  }`}
                >
                  <div className="flex gap-2.5 items-start">
                    <CheckCircle className={`w-5 h-5 shrink-0 mt-0.5 ${
                      userAnswerIdx === activeQuestion.correctOptionIndex ? 'text-emerald-700' : 'text-red-700'
                    }`} />
                    <div className="text-xs">
                      <p className="font-extrabold text-sm">
                        {userAnswerIdx === activeQuestion.correctOptionIndex 
                          ? `Félicitations ! +${150 * (streak - 1 || 1)} points`
                          : 'Oups, ce n\'est pas tout à fait ça !'}
                      </p>
                      {activeQuestion.explanation && (
                        <p className="font-medium opacity-90 mt-1 leading-relaxed max-w-xl">
                          <strong className="font-bold">Explication :</strong> {activeQuestion.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={nextQuestion}
                    className="w-full sm:w-auto px-5 py-2.5 bg-primary hover:opacity-90 text-white rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer select-none border-none shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <span>{currentIdx < filteredQuestions.length - 1 ? 'Question suivante' : 'Voir les résultats'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {gameState === 'results' && (
          /* RESULTS SCOREBOARD */
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center space-y-6 bg-white border border-outline-variant/30 rounded-2xl p-8 md:p-10 shadow-md max-w-xl mx-auto"
          >
            <div className="w-16 h-16 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center mx-auto shadow-sm border border-yellow-200 animate-bounce">
              <Trophy className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-sans font-black text-2xl text-on-surface">
                Évaluation Terminée !
              </h3>
              <p className="text-xs text-on-surface-variant font-medium max-w-sm mx-auto leading-relaxed">
                Félicitations pour avoir complété le module <strong className="text-on-surface">{selectedSubject?.name}</strong> au niveau <strong className="text-on-surface">{selectedLevel}</strong>. Vos efforts riment avec excellence !
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-[#fff9e6] border border-[#ffe099] p-4 rounded-2xl text-center">
                <span className="text-[10px] font-black uppercase text-amber-900 tracking-wider">Score Obtenu</span>
                <p className="font-mono text-2xl font-black text-amber-950 mt-1">{score} pts</p>
              </div>
              <div className="bg-[#eefcf2] border border-[#cff7db] p-4 rounded-2xl text-center">
                <span className="text-[10px] font-black uppercase text-emerald-950 tracking-wider">XP Cumulé</span>
                <p className="font-mono text-2xl font-black text-emerald-950 mt-1">+{earnedXP} XP</p>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row justify-center gap-3">
              <button
                onClick={() => selectSubjectAndStart(selectedSubject!)}
                className="flex items-center justify-center gap-2 bg-[#006a37] text-white font-extrabold px-6 py-3 rounded-xl text-xs hover:opacity-95 shadow-sm transition-all border-none cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Recommencer ce test</span>
              </button>
              <button
                onClick={() => setGameState('setup')}
                className="flex items-center justify-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-on-surface font-extrabold px-6 py-3 rounded-xl text-xs transition-all border border-neutral-300 cursor-pointer"
              >
                <History className="w-4 h-4" />
                <span>Autres modules</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Badges Achievements Panel */}
      <section className="space-y-4 pt-6 border-t border-outline-variant/10">
        <div className="flex items-center gap-2 px-1">
          <Award className="w-4 h-4 text-primary" />
          <h4 className="font-sans font-extrabold text-[11px] text-on-surface-variant uppercase tracking-widest">
            Vos Succès d'Excellence
          </h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`glass-card p-4 rounded-2xl flex flex-col items-center text-center space-y-2 border transition-all ${
                b.unlocked 
                  ? 'border-emerald-300 bg-emerald-50/20 shadow-sm' 
                  : 'grayscale opacity-50 border-outline-variant/10'
              }`}
            >
              <span className="text-3xl" role="img" aria-label={b.name}>{b.icon}</span>
              <div className="space-y-1">
                <h5 className="font-sans font-extrabold text-xs text-on-surface leading-tight">
                  {b.name}
                </h5>
                <p className="text-[10px] text-on-surface-variant leading-relaxed max-w-[150px] mx-auto">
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
