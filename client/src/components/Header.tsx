import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaGraduationCap, FaBars, FaTimes, FaPhone, FaEnvelope, FaFacebook, FaYoutube } from 'react-icons/fa';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/courses', label: 'Courses' },
  { path: '/teachers', label: 'Teachers' },
  { path: '/notices', label: 'Notices' },
  { path: '/events', label: 'Events' },
  { path: '/epathshala', label: 'E-Pathshala' },
  { path: '/contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-blue-900 text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+977" className="flex items-center gap-1.5 hover:text-amber-300 transition-colors">
              <FaPhone className="text-amber-400" /> +977-XX-XXXXXX
            </a>
            <a href="mailto:info@nepalschool.edu.np" className="flex items-center gap-1.5 hover:text-amber-300 transition-colors">
              <FaEnvelope className="text-amber-400" /> info@nss.edu.np
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="hover:text-amber-300 transition-colors"><FaFacebook /></a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="hover:text-amber-300 transition-colors"><FaYoutube /></a>
            <span className="mx-2 text-gray-400">|</span>
            <Link to="/admin/login" className="hover:text-amber-300 transition-colors font-medium">Admin Portal</Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className={`transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white shadow-sm'}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-800 to-blue-950 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
                <FaGraduationCap className="text-amber-400 text-xl md:text-2xl" />
              </div>
              <div>
                <div className="font-bold text-blue-900 text-sm md:text-base leading-tight">Nepal Secondary</div>
                <div className="font-bold text-blue-900 text-sm md:text-base leading-tight">School</div>
                <div className="text-xs text-gray-500 hidden md:block">Rautahat, Nepal</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map(({ path, label }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive(path)
                        ? 'bg-blue-800 text-white shadow-sm'
                        : 'text-gray-700 hover:bg-blue-50 hover:text-blue-800'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg animate-fade-down">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`block px-4 py-2.5 rounded-lg font-medium transition-all ${
                    isActive(path)
                      ? 'bg-blue-800 text-white'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-800'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                to="/admin/login"
                className="block px-4 py-2.5 rounded-lg font-medium text-gray-500 hover:bg-gray-50 border-t border-gray-100 mt-2 pt-3"
              >
                Admin Portal
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
