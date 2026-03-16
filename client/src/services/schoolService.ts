import api from './api';
import { SchoolInfo, Course, Teacher, Notice, Event, Contact } from '../types';

export const schoolService = {
  // School Info
  getSchoolInfo: async (): Promise<SchoolInfo> => {
    const response = await api.get('/public/school-info');
    return response.data;
  },

  // Courses
  getCourses: async (): Promise<Course[]> => {
    const response = await api.get('/public/courses');
    return response.data;
  },

  // Teachers
  getTeachers: async (): Promise<Teacher[]> => {
    const response = await api.get('/public/teachers');
    return response.data;
  },

  // Notices
  getNotices: async (): Promise<Notice[]> => {
    const response = await api.get('/public/notices');
    return response.data;
  },

  getSplashNotices: async (): Promise<Notice[]> => {
    const response = await api.get('/public/splash-notices');
    return response.data;
  },

  // Events
  getEvents: async (): Promise<Event[]> => {
    const response = await api.get('/public/events');
    return response.data;
  },

  // Contact
  submitContact: async (contactData: Omit<Contact, '_id' | 'isRead' | 'createdAt'>): Promise<void> => {
    await api.post('/public/contact', contactData);
  }
};
