import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { FaGraduationCap, FaEye, FaEyeSlash, FaLock, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';

const AdminLogin: React.FC = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSetup, setIsSetup] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = isSetup
        ? await authService.setup(form.username, form.password, 'admin@nss.edu.np')
        : await authService.login(form.username, form.password);
      authService.setAuth(response.token, response.admin);
      toast.success(isSetup ? 'Admin account created!' : 'Login successful!');
      navigate('/admin/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 flex-col items-center justify-center p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-amber-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-60 h-60 bg-blue-400 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 text-center">
          <div className="w-24 h-24 bg-amber-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <FaGraduationCap className="text-white text-4xl" />
          </div>
          <h1 className="text-3xl font-extrabold mb-2">Nepal Secondary School</h1>
          <p className="text-blue-200 text-lg mb-2">Bishrampur Brindaban-02</p>
          <p className="text-blue-300 text-sm">Rautahat, Nepal</p>
          <div className="mt-8 grid grid-cols-2 gap-4 text-left">
            {['Manage School Info', 'Add/Edit Courses', 'Teacher Profiles', 'Post Notices'].map(f => (
              <div key={f} className="glass-card px-4 py-3 text-sm font-medium text-blue-100">
                ✓ {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-8 lg:hidden">
            <div className="w-16 h-16 bg-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FaGraduationCap className="text-amber-400 text-2xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Nepal Secondary School</h2>
            <p className="text-gray-500 text-sm">Admin Portal</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">
              {isSetup ? 'Create Admin Account' : 'Welcome Back'}
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              {isSetup ? 'Set up the initial admin credentials' : 'Sign in to manage the school website'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Username</label>
                <div className="relative">
                  <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input id="username" name="username" type="text" required
                    value={form.username} onChange={handleChange}
                    placeholder="Enter username" className="input-field pl-10" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input id="password" name="password" type={showPwd ? 'text' : 'password'} required
                    value={form.password} onChange={handleChange}
                    placeholder="Enter password" className="input-field pl-10 pr-10" />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPwd ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="w-full btn-primary py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="spinner-sm"></span>
                    {isSetup ? 'Creating...' : 'Signing in...'}
                  </span>
                ) : (isSetup ? 'Create Account' : 'Sign In')}
              </button>
            </form>

            <div className="mt-5 text-center">
              <button onClick={() => setIsSetup(!isSetup)}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
                {isSetup ? '← Back to Login' : 'First time? Set up admin account'}
              </button>
            </div>
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            © {new Date().getFullYear()} Nepal Secondary School. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
