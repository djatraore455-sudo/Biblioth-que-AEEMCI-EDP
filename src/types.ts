export interface LibraryDocument {
  id: string;
  title: string;
  author: string;
  description: string;
  category: string;
  level: string;
  year: string;
  progress: number; // 0 for "Nouveau", or percentage 1-100
  tags: string[];
  date: string;
  approved: boolean;
  submitter: string;
  fileSize?: string;
  imageUrl?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  subject?: string;
  level?: string;
  explanation?: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
  description: string;
}

export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  timeAgo: string;
  date: string;
}

export type ViewType = 'home' | 'library' | 'quiz' | 'profile' | 'admin' | 'upload' | 'support';
