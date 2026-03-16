import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { toast } from 'react-toastify';
import {
  FaGraduationCap, FaUsers, FaBullhorn, FaCalendarAlt,
  FaEnvelope, FaBook, FaChartBar, FaArrowRight
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

interface Stats {
  courses: number;
  teachers: number;
  notices: number;
  events: number;
  unreadContacts: number;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats>({ courses: 0, teachers: 0, notices: 0, events: 0, unreadContacts: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getStats().then(d => { setStats(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const statCards = [
    { icon: <FaBook />, label: 'Total Courses', value: stats.courses, color: 'from-blue-500 to-blue-700', link: '/admin/courses' },
    { icon: <FaUsers />, label: 'Total Teachers', value: stats.teachers, color: 'from-green-500 to-green-700', link: '/admin/teachers' },
    { icon: <FaBullhorn />, label: 'Notices Posted', value: stats.notices, color: 'from-orange-500 to-orange-700', link: '/admin/notices' },
    { icon: <FaCalendarAlt />, label: 'Events Added', value: stats.events, color: 'from-purple-500 to-purple-700', link: '/admin/events' },
    { icon: <FaEnvelope />, label: 'Unread Messages', value: stats.unreadContacts, color: 'from-red-500 to-red-700', link: '/admin/contacts' },
  ];

  const quickActions = [
    { icon: <FaGraduationCap />, label: 'School Info', sub: 'Edit name, address, logo', link: '/admin/school-info', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
    { icon: <FaBook />, label: 'Add Course', sub: 'Create a new course', link: '/admin/courses', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
    { icon: <FaUsers />, label: 'Add Teacher', sub: 'Add a teacher profile', link: '/admin/teachers', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
    { icon: <FaBullhorn />, label: 'Post Notice', sub: 'Publish a school notice', link: '/admin/notices', color: 'bg-orange-50 text-orange-700 hover:bg-orange-100' },
    { icon: <FaCalendarAlt />, label: 'Add Event', sub: 'Schedule a new event', link: '/admin/events', color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
    { icon: <FaEnvelope />, label: 'View Messages', sub: 'Check contact inbox', link: '/admin/contacts', color: 'bg-red-50 text-red-700 hover:bg-red-100' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's an overview of your school website.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
        {statCards.map((s, i) => (
          <Link key={i} to={s.link} className={`stat-card bg-gradient-to-br ${s.color} group`}>
            <div className="text-white/80 text-2xl mb-3">{s.icon}</div>
            <div className="text-3xl font-bold text-white mb-1">
              {loading ? '...' : s.value}
            </div>
            <div className="text-white/80 text-sm font-medium">{s.label}</div>
            <div className="mt-3 flex items-center gap-1 text-white/60 text-xs group-hover:text-white transition-colors">
              Manage <FaArrowRight className="text-xs" />
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="admin-card">
        <div className="flex items-center gap-2 mb-6">
          <FaChartBar className="text-blue-700 text-xl" />
          <h2 className="text-xl font-bold text-gray-800">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((a, i) => (
            <Link key={i} to={a.link}
              className={`${a.color} rounded-2xl p-4 text-center transition-all group`}>
              <div className="text-2xl mb-2 flex justify-center">{a.icon}</div>
              <div className="font-semibold text-sm mb-0.5">{a.label}</div>
              <div className="text-xs opacity-70">{a.sub}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="mt-6 admin-card bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-800 text-white rounded-xl flex items-center justify-center">
            <FaGraduationCap />
          </div>
          <div>
            <h3 className="font-bold text-gray-800">Nepal Secondary School Admin Portal</h3>
            <p className="text-gray-600 text-sm">Manage all aspects of your school website from this panel.</p>
          </div>
          <Link to="/" className="ml-auto btn-outline text-sm py-1.5 px-4" target="_blank">
            View Website
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
