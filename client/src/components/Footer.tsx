import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaGraduationCap, FaPhone, FaEnvelope, FaMapMarkerAlt,
  FaFacebook, FaYoutube, FaInstagram, FaTwitter,
  FaExternalLinkAlt, FaHeart
} from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-950 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* School Info */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                <FaGraduationCap className="text-white text-lg" />
              </div>
              <div>
                <div className="font-bold text-white leading-tight">Nepal Secondary</div>
                <div className="font-bold text-white leading-tight">School</div>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-5">
              Providing quality education to the youth of Rautahat since our establishment.
              Nurturing minds, building futures, and shaping responsible citizens.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer"
                className="w-9 h-9 bg-blue-800 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors">
                <FaFacebook />
              </a>
              <a href="https://www.twitter.com" target="_blank" rel="noreferrer"
                className="w-9 h-9 bg-blue-800 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors">
                <FaTwitter />
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer"
                className="w-9 h-9 bg-blue-800 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors">
                <FaInstagram />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer"
                className="w-9 h-9 bg-blue-800 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-lg mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-amber-500 rounded-full inline-block"></span>
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/courses', label: 'Our Courses' },
                { to: '/teachers', label: 'Our Teachers' },
                { to: '/notices', label: 'Notices' },
                { to: '/events', label: 'Events' },
                { to: '/contact', label: 'Contact Us' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-blue-200 hover:text-amber-400 transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0"></span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-white text-lg mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-amber-500 rounded-full inline-block"></span>
              Resources
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: 'https://epathshala.gov.np/', label: 'E-Pathshala (Gov)' },
                { href: 'https://moecdc.gov.np/', label: 'Ministry of Education' },
                { href: 'https://neb.ntc.net.np/', label: 'NEB Nepal' },
                { href: 'https://www.doe.gov.np/', label: 'Dept. of Education' },
                { href: 'https://cdc.gov.np/', label: 'Curriculum Dev. Centre' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noreferrer"
                    className="text-blue-200 hover:text-amber-400 transition-colors text-sm flex items-center gap-2">
                    <FaExternalLinkAlt className="text-amber-500 text-xs flex-shrink-0" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-lg mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-amber-500 rounded-full inline-block"></span>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-amber-400 mt-1 flex-shrink-0" />
                <span className="text-blue-200 text-sm leading-relaxed">
                  Bishrampur Brindaban-02,<br />Rautahat, Nepal
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-amber-400 flex-shrink-0" />
                <a href="tel:+977" className="text-blue-200 hover:text-amber-400 transition-colors text-sm">
                  +977-XX-XXXXXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-amber-400 flex-shrink-0" />
                <a href="mailto:info@nss.edu.np" className="text-blue-200 hover:text-amber-400 transition-colors text-sm">
                  info@nss.edu.np
                </a>
              </li>
            </ul>
            <div className="mt-5 p-3 bg-blue-900 rounded-xl">
              <p className="text-xs text-blue-300 font-medium mb-1">Office Hours</p>
              <p className="text-blue-200 text-sm">Sun – Fri: 10:00 AM – 5:00 PM</p>
              <p className="text-blue-400 text-xs mt-0.5">Saturday & Holidays: Closed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-900 py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-blue-300">
          <p>© {currentYear} Nepal Secondary School, Rautahat. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <FaHeart className="text-red-400 text-xs animate-pulse" /> for quality education
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
