import React, { useState } from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import {
  FaGraduationCap, FaTachometerAlt, FaSchool, FaBook, FaUsers,
  FaBullhorn, FaCalendarAlt, FaEnvelope, FaSignOutAlt, FaBars, FaTimes
} from 'react-icons/fa';
import AdminDashboard from '../../pages/admin/AdminDashboard';
import SchoolInfoManagement from '../../pages/admin/SchoolInfo';
import CoursesManagement from '../../pages/admin/CoursesManagement';
import TeachersManagement from '../../pages/admin/TeachersManagement';
import NoticesManagement from '../../pages/admin/NoticesManagement';
import EventsManagement from '../../pages/admin/EventsManagement';
import ContactsManagement from '../../pages/admin/ContactsManagement';

const navItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
  { path: '/admin/school-info', label: 'School Info', icon: <FaSchool /> },
  { path: '/admin/courses', label: 'Courses', icon: <FaBook /> },
  { path: '/admin/teachers', label: 'Teachers', icon: <FaUsers /> },
  { path: '/admin/notices', label: 'Notices', icon: <FaBullhorn /> },
  { path: '/admin/events', label: 'Events', icon: <FaCalendarAlt /> },
  { path: '/admin/contacts', label: 'Contacts', icon: <FaEnvelope /> },
];

const AdminLayout: React.FC = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (path: string) =>
    path === '/admin/dashboard' ? location.pathname === path : location.pathname.startsWith(path);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    window.location.href = '/admin/login';
  };

  const user = (() => { try { return JSON.parse(localStorage.getItem('adminUser') || '{}'); } catch { return {}; } })();

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar Overlay (Mobile) */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 h-screen z-50 lg:z-auto w-64 bg-blue-950 text-white flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} shrink-0`}>
        {/* Logo */}
        <div className="p-5 border-b border-blue-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
              <FaGraduationCap className="text-white text-lg" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm text-white leading-tight">Nepal Secondary School</div>
              <div className="text-blue-300 text-xs">Admin Panel</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 overflow-y-auto">
          <div className="space-y-1">
            {navItems.map(({ path, label, icon }) => (
              <Link key={path} to={path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${
                  isActive(path)
                    ? 'bg-white/15 text-white shadow-sm'
                    : 'text-blue-200 hover:bg-white/10 hover:text-white'
                }`}>
                <span className="text-base">{icon}</span>
                {label}
                {path === '/admin/contacts' && (
                  <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">!</span>
                )}
              </Link>
            ))}
          </div>
        </nav>

        {/* User / Logout */}
        <div className="p-3 border-t border-blue-900">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 bg-amber-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
              {(user.username?.[0] || 'A').toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-white text-sm font-medium truncate">{user.username || 'Admin'}</div>
              <div className="text-blue-400 text-xs">Administrator</div>
            </div>
          </div>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-blue-200 hover:bg-white/10 hover:text-white transition-all text-sm font-medium">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white shadow-sm sticky top-0 z-30 px-6 py-3 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100">
            <FaBars />
          </button>
          <div className="flex-1">
            <h2 className="font-semibold text-gray-700 text-sm">
              {navItems.find(n => isActive(n.path))?.label || 'Admin'}
            </h2>
          </div>
          <Link to="/" target="_blank"
            className="text-xs text-blue-600 hover:text-blue-800 font-medium bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors">
            View Website ↗
          </Link>
        </header>

        <main className="flex-1 p-6 md:p-8 overflow-auto">
          <Routes>
            <Route path="/dashboard" element={<AdminDashboard />} />
            <Route path="/school-info" element={<SchoolInfoManagement />} />
            <Route path="/courses" element={<CoursesManagement />} />
            <Route path="/teachers" element={<TeachersManagement />} />
            <Route path="/notices" element={<NoticesManagement />} />
            <Route path="/events" element={<EventsManagement />} />
            <Route path="/contacts" element={<ContactsManagement />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
