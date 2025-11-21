export interface User {
  name: string;
  email: string;
  level: 'Explorer' | 'Practitioner' | 'Multiplier' | 'Catalyst' | 'Movement Leader';
  avatar?: string;
  bio?: string;
}

export interface Video {
  id: string;
  title: string;
  duration: string;
  isCompleted: boolean;
}

export interface Module {
  id: number;
  title: string;
  videos: Video[];
  isProjectSubmitted?: boolean;
}

export interface Course {
  id: string;
  title: string;
  category: string;
  progress: number; // 0-100
  totalModules: number;
  completedModules: number;
  image: string;
  level: string;
  modules?: Module[];
  shortDescription?: string;
  instructor?: string;
  duration?: string;
}

export interface Session {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'Cohort' | 'Coaching' | 'Live Q&A';
  status: 'Upcoming' | 'Completed';
}

export interface Notification {
  id: string;
  title: string;
  isRead: boolean;
}

export type PageState = 
  | 'LOGIN' 
  | 'SIGNUP' 
  | 'FORGOT_PASSWORD' 
  | 'DASHBOARD' 
  | 'COURSES' 
  | 'SESSIONS' 
  | 'PROFILE' 
  | 'SETTINGS'
  | 'COURSE_DETAIL'
  | 'COURSE_PLAYER';