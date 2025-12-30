// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'admin';
  companyId?: string;
  status: 'active' | 'paused';
  createdAt: Date;
  lastLoginAt?: Date;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  status: 'active' | 'paused';
  studentCount: number;
}

// Content types
export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  enabled: boolean;
  thumbnailUrl?: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  order: number;
  enabled: boolean;
  videoUrl: string;
  videoDuration: number; // seconds
  documents: Document[];
  reviewsEnabled: boolean;
  requireComments: boolean;
}

export interface Document {
  id: string;
  lessonId: string;
  title: string;
  type: 'pdf' | 'slides' | 'other';
  url: string;
}

// Progress tracking
export interface StudentProgress {
  lessonId: string;
  studentId: string;
  completed: boolean;
  videoPosition: number; // seconds
  completedAt?: Date;
}

// Reviews
export interface Review {
  id: string;
  lessonId: string;
  studentId: string;
  studentName: string;
  rating: number; // 1-5
  comment?: string;
  status: 'pending' | 'approved' | 'flagged';
  showOnLanding: boolean;
  createdAt: Date;
}

// Analytics
export interface PlatformStats {
  totalStudents: number;
  activeStudents: number;
  totalCompanies: number;
  totalModules: number;
  totalLessons: number;
  averageRating: number;
  totalWatchTime: number; // minutes
  completionRate: number; // percentage
}

// Auth
export interface AuthSession {
  user: User | null;
  isAuthenticated: boolean;
}
