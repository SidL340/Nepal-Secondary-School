export interface SchoolInfo {
  _id?: string;
  name: string;
  address: string;
  phone?: string;
  email?: string;
  description?: string;
  mission?: string;
  vision?: string;
  principalMessage?: string;
  establishedYear?: string;
  logo?: string;
  images?: string[];
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
  };
  updatedAt?: string;
}

export interface Course {
  _id?: string;
  title: string;
  description: string;
  duration?: string;
  level: 'Primary' | 'Secondary' | 'Higher Secondary';
  fees?: string;
  subjects?: string[];
  image?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Teacher {
  _id?: string;
  name: string;
  position: string;
  qualification: string;
  experience?: string;
  subjects?: string[];
  email?: string;
  phone?: string;
  photo?: string;
  bio?: string;
  isActive: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Notice {
  _id?: string;
  title: string;
  content: string;
  category: 'General' | 'Exam' | 'Holiday' | 'Event' | 'Admission' | 'Result';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  isSplash: boolean;
  file?: string;
  publishDate: string;
  expiryDate?: string;
  isActive: boolean;
  createdAt?: string;
}

export interface Event {
  _id?: string;
  title: string;
  description: string;
  date: string;
  time?: string;
  venue?: string;
  category: 'Academic' | 'Cultural' | 'Sports' | 'Meeting' | 'Celebration';
  image?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Contact {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt?: string;
}

export interface Admin {
  _id?: string;
  username: string;
  email: string;
  role: string;
  createdAt?: string;
}

export interface LoginResponse {
  token: string;
  admin: Admin;
}
