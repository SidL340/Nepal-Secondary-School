import api from './api';
import { SchoolInfo, Course, Teacher, Notice, Event, Contact } from '../types';

export const adminService = {
  // Stats
  getStats: async (): Promise<{courses: number; teachers: number; notices: number; events: number; unreadContacts: number}> => {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  // School Info
  getSchoolInfo: async (): Promise<SchoolInfo> => {
    const response = await api.get('/admin/school-info');
    return response.data;
  },

  updateSchoolInfo: async (formData: FormData): Promise<SchoolInfo> => {
    const response = await api.post('/admin/school-info', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  // Courses
  getCourses: async (): Promise<Course[]> => {
    const response = await api.get('/admin/courses');
    return response.data;
  },

  createCourse: async (formData: FormData): Promise<Course> => {
    const response = await api.post('/admin/courses', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  updateCourse: async (id: string, formData: FormData): Promise<Course> => {
    const response = await api.put(`/admin/courses/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  deleteCourse: async (id: string): Promise<void> => {
    await api.delete(`/admin/courses/${id}`);
  },

  // Teachers
  getTeachers: async (): Promise<Teacher[]> => {
    const response = await api.get('/admin/teachers');
    return response.data;
  },

  createTeacher: async (formData: FormData): Promise<Teacher> => {
    const response = await api.post('/admin/teachers', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  updateTeacher: async (id: string, formData: FormData): Promise<Teacher> => {
    const response = await api.put(`/admin/teachers/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  deleteTeacher: async (id: string): Promise<void> => {
    await api.delete(`/admin/teachers/${id}`);
  },

  // Notices
  getNotices: async (): Promise<Notice[]> => {
    const response = await api.get('/admin/notices');
    return response.data;
  },

  createNotice: async (formData: FormData): Promise<Notice> => {
    const response = await api.post('/admin/notices', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  updateNotice: async (id: string, formData: FormData): Promise<Notice> => {
    const response = await api.put(`/admin/notices/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  deleteNotice: async (id: string): Promise<void> => {
    await api.delete(`/admin/notices/${id}`);
  },

  // Events
  getEvents: async (): Promise<Event[]> => {
    const response = await api.get('/admin/events');
    return response.data;
  },

  createEvent: async (formData: FormData): Promise<Event> => {
    const response = await api.post('/admin/events', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  updateEvent: async (id: string, formData: FormData): Promise<Event> => {
    const response = await api.put(`/admin/events/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  deleteEvent: async (id: string): Promise<void> => {
    await api.delete(`/admin/events/${id}`);
  },

  // Contacts
  getContacts: async (): Promise<Contact[]> => {
    const response = await api.get('/admin/contacts');
    return response.data;
  },

  markContactAsRead: async (id: string): Promise<Contact> => {
    const response = await api.put(`/admin/contacts/${id}/read`);
    return response.data;
  },

  deleteContact: async (id: string): Promise<void> => {
    await api.delete(`/admin/contacts/${id}`);
  }
};
