import React from 'react';
import { Link } from 'react-router-dom';
import { FaExternalLinkAlt, FaBookOpen, FaLaptop, FaGraduationCap, FaArrowRight } from 'react-icons/fa';

const gradeLinks = [
  { grade: 'Grade 1-5', label: 'Primary Level', href: 'https://epathshala.gov.np/', color: 'bg-green-100 text-green-700 border-green-200' },
  { grade: 'Grade 6-8', label: 'Lower Secondary', href: 'https://epathshala.gov.np/', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { grade: 'Grade 9-10', label: 'Secondary Level (SEE)', href: 'https://epathshala.gov.np/', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { grade: 'Grade 11-12', label: 'Higher Secondary', href: 'https://epathshala.gov.np/', color: 'bg-purple-100 text-purple-700 border-purple-200' },
];

const resources = [
  { title: 'Digital Textbooks', desc: 'Free e-books for all grades in Nepali and English', icon: <FaBookOpen />, href: 'https://epathshala.gov.np/' },
  { title: 'Learning Videos', desc: 'Educational video content by subject experts', icon: <FaLaptop />, href: 'https://epathshala.gov.np/' },
  { title: 'Practice Materials', desc: 'Exercises, model questions, and past papers', icon: <FaGraduationCap />, href: 'https://epathshala.gov.np/' },
];

const EPathshala: React.FC = () => {
  return (
    <div className="flex-grow">
      <div className="page-hero">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm px-4 py-1.5 rounded-full mb-4 font-medium">
            <FaLaptop /> Government of Nepal — Official Resource
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">E-Pathshala</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Access the national digital learning platform — free textbooks, videos, and educational resources for all grades.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white">Home</Link><span>/</span><span className="text-white">E-Pathshala</span>
          </div>
        </div>
      </div>

      {/* Main CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <FaLaptop className="text-white text-3xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Nepal Government E-Pathshala Portal</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              E-Pathshala is the official digital education platform by the Government of Nepal's Ministry of Education,
              Science and Technology. It provides free access to textbooks, educational videos, and learning materials
              for students from Grades 1 to 12.
            </p>
            <a href="https://epathshala.gov.np/" target="_blank" rel="noreferrer"
              className="btn-primary inline-flex items-center gap-2 px-10 py-3.5 text-base animate-pulse-glow">
              Access E-Pathshala <FaExternalLinkAlt className="text-sm" />
            </a>
            <p className="text-xs text-gray-400 mt-3">Opens official Government of Nepal website</p>
          </div>
        </div>
      </section>

      {/* Grade Links */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title text-center">Access by Grade Level</h2>
            <div className="section-divider"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {gradeLinks.map((g, i) => (
              <a key={i} href={g.href} target="_blank" rel="noreferrer"
                className={`card-hover text-center border ${g.color} group`}>
                <div className={`text-3xl font-bold mb-2 ${g.color.split(' ')[1]}`}>{g.grade}</div>
                <p className="font-semibold text-gray-800 text-sm mb-3">{g.label}</p>
                <span className="text-xs font-semibold flex items-center justify-center gap-1 group-hover:gap-2 transition-all">
                  Open <FaArrowRight className="text-xs" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title text-center">Available Resources</h2>
            <div className="section-divider"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {resources.map((r, i) => (
              <a key={i} href={r.href} target="_blank" rel="noreferrer" className="card-hover group">
                <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:bg-blue-800 group-hover:text-white transition-all">
                  {r.icon}
                </div>
                <h3 className="font-bold text-xl text-gray-800 mb-2">{r.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{r.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-blue-600 text-sm font-semibold group-hover:gap-2 transition-all">
                  Access Resource <FaExternalLinkAlt className="text-xs" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Other Links */}
      <section className="py-10 bg-blue-950">
        <div className="container mx-auto px-4 text-center">
          <p className="text-blue-300 text-sm mb-4">Other useful education links from Government of Nepal</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { href: 'https://moecdc.gov.np/', label: 'Ministry of Education' },
              { href: 'https://neb.ntc.net.np/', label: 'NEB (Class 11-12)' },
              { href: 'https://www.doe.gov.np/', label: 'Dept. of Education' },
              { href: 'https://cdc.gov.np/', label: 'Curriculum Dev. Centre' },
            ].map((l, i) => (
              <a key={i} href={l.href} target="_blank" rel="noreferrer"
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-blue-200 hover:text-white text-sm rounded-xl transition-colors flex items-center gap-1.5">
                <FaExternalLinkAlt className="text-xs" /> {l.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EPathshala;
