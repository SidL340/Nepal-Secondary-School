import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { schoolService } from '../services/schoolService';
import { SchoolInfo } from '../types';
import {
  FaGraduationCap, FaBookOpen, FaUsers, FaHeart, FaStar,
  FaMapMarkerAlt, FaArrowRight, FaLandmark
} from 'react-icons/fa';

const API = 'http://localhost:5000';

const About: React.FC = () => {
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    schoolService.getSchoolInfo().then(d => { setSchoolInfo(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const values = [
    { icon: <FaBookOpen />, title: 'Academic Excellence', desc: 'Rigorous curriculum aligned with national standards', color: 'bg-blue-100 text-blue-700' },
    { icon: <FaHeart />, title: 'Character Development', desc: 'Building values, ethics, and moral integrity', color: 'bg-red-100 text-red-700' },
    { icon: <FaUsers />, title: 'Community Spirit', desc: 'Fostering teamwork, collaboration, and inclusivity', color: 'bg-green-100 text-green-700' },
    { icon: <FaStar />, title: 'Innovation', desc: 'Encouraging creativity and modern thinking', color: 'bg-amber-100 text-amber-700' },
  ];

  if (loading) return <div className="flex justify-center items-center h-96"><div className="spinner"></div></div>;

  return (
    <div className="flex-grow">
      {/* Hero */}
      <div className="page-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About Our School</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Learn about Nepal Secondary School's history, mission, and commitment to quality education.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">About</span>
          </div>
        </div>
      </div>

      {/* About Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="section-title mt-2">{schoolInfo?.name || 'Nepal Secondary School'}</h2>
              <div className="section-divider-left"></div>
              <p className="text-gray-600 leading-relaxed mb-6">
                {schoolInfo?.description || 'Nepal Secondary School has been a cornerstone of education in Rautahat district, providing quality learning opportunities to the youth of the community. Our institution is dedicated to nurturing well-rounded individuals who contribute positively to society.'}
              </p>
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl mb-4">
                <FaMapMarkerAlt className="text-blue-700 text-xl flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Location</p>
                  <p className="text-gray-600 text-sm">{schoolInfo?.address || 'Bishrampur Brindaban 02, Rautahat, Nepal'}</p>
                </div>
              </div>
              {schoolInfo?.establishedYear && (
                <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl">
                  <FaLandmark className="text-amber-700 text-xl flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Established</p>
                    <p className="text-gray-600 text-sm">{schoolInfo.establishedYear}</p>
                  </div>
                </div>
              )}
            </div>
            <div>
              {schoolInfo?.logo ? (
                <img src={`${API}/uploads/${schoolInfo.logo}`} alt="School Logo"
                  className="w-full max-w-sm mx-auto rounded-3xl shadow-2xl" />
              ) : (
                <div className="w-full max-w-sm mx-auto rounded-3xl bg-gradient-to-br from-blue-800 to-blue-950 h-72 flex items-center justify-center shadow-2xl">
                  <div className="text-center text-white">
                    <FaGraduationCap className="text-7xl mx-auto mb-4 text-amber-400" />
                    <p className="font-bold text-xl">Nepal Secondary School</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Purpose</span>
            <h2 className="section-title mt-2 text-center">Mission & Vision</h2>
            <div className="section-divider"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <div className="w-12 h-12 bg-blue-800 text-white rounded-xl flex items-center justify-center mb-4 text-xl">
                <FaBookOpen />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                {schoolInfo?.mission || 'To provide holistic, quality education that empowers students with knowledge, skills, and values to become responsible citizens. We strive to create a nurturing learning environment that respects cultural heritage while embracing modern educational practices.'}
              </p>
            </div>
            <div className="card bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
              <div className="w-12 h-12 bg-amber-600 text-white rounded-xl flex items-center justify-center mb-4 text-xl">
                <FaStar />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                {schoolInfo?.vision || 'To be the leading educational institution in Rautahat district that fosters excellence, innovation, and character development. We envision a school where every student discovers their potential and contributes meaningfully to society.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      {schoolInfo?.principalMessage && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">From Our Leader</span>
                <h2 className="section-title mt-2 text-center">Principal's Message</h2>
                <div className="section-divider"></div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 md:p-12 border border-blue-100">
                <div className="text-6xl text-blue-200 font-serif leading-none mb-4">"</div>
                <p className="text-gray-700 text-lg leading-relaxed mb-6 italic whitespace-pre-wrap">
                  {schoolInfo.principalMessage}
                </p>
                <div className="text-6xl text-blue-200 font-serif leading-none text-right mb-4">"</div>
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center text-white font-bold">P</div>
                  <div>
                    <div className="font-bold text-gray-800">School Principal</div>
                    <div className="text-gray-500 text-sm">Nepal Secondary School</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">What Drives Us</span>
            <h2 className="section-title mt-2 text-center">Our Core Values</h2>
            <div className="section-divider"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="card-hover text-center group">
                <div className={`w-14 h-14 ${v.color} rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl group-hover:scale-110 transition-transform`}>
                  {v.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Gallery */}
      {schoolInfo?.images && schoolInfo.images.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Campus</span>
              <h2 className="section-title mt-2 text-center">School Gallery</h2>
              <div className="section-divider"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {schoolInfo.images.slice(0, 8).map((img, i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden group cursor-pointer">
                  <img
                    src={img.startsWith('http') ? img : `${API}/uploads/${img}`}
                    alt={`Gallery ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-blue-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Our School?</h2>
          <p className="text-blue-200 mb-8 max-w-xl mx-auto">
            We welcome students who are eager to learn and grow. Contact us today for admission information.
          </p>
          <Link to="/contact" className="btn-secondary px-10 py-3 text-base">
            Contact Us <FaArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
