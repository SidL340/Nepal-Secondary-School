import api from './api';
import { LoginResponse } from '../types';

export const authService = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', { username, password });
    return response.data;
  },

  setup: async (username: string, password: string, email: string): Promise<LoginResponse> => {
    const response = await api.post('/auth/setup', { username, password, email });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  },

  getToken: (): string | null => {
    return localStorage.getItem('adminToken');
  },

  getUser: () => {
    const userStr = localStorage.getItem('adminUser');
    return userStr ? JSON.parse(userStr) : null;
  },

  setAuth: (token: string, user: any) => {
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminUser', JSON.stringify(user));
  },

  isAuthenticated: (): boolean => {
    return !!authService.getToken();
  }
};
