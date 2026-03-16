import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { schoolService } from '../services/schoolService';
import { Notice } from '../types';
import { FaBullhorn, FaCalendarAlt, FaFilter, FaDownload, FaSearch } from 'react-icons/fa';

const CATEGORIES = ['All', 'General', 'Exam', 'Holiday', 'Event', 'Admission', 'Result'];

const Notices: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [filtered, setFiltered] = useState<Notice[]>([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    schoolService.getNotices().then(d => { setNotices(d); setFiltered(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let data = notices;
    if (category !== 'All') data = data.filter(n => n.category === category);
    if (search) data = data.filter(n => n.title.toLowerCase().includes(search.toLowerCase()));
    setFiltered(data);
  }, [category, search, notices]);

  const priorityClass = (p: string) => {
    if (p === 'Urgent') return 'badge-urgent';
    if (p === 'High') return 'badge-high';
    if (p === 'Medium') return 'badge-medium';
    return 'badge-low';
  };

  if (loading) return <div className="flex justify-center items-center h-96"><div className="spinner"></div></div>;

  return (
    <div className="flex-grow">
      <div className="page-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Notices</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Stay up to date with important school announcements.</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white">Home</Link><span>/</span><span className="text-white">Notices</span>
          </div>
        </div>
      </div>
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-8 flex flex-col md:flex-row gap-4">
            <div className="flex flex-wrap gap-2 flex-1">
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${category === c ? 'bg-blue-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {c}
                </button>
              ))}
            </div>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
                className="input-field pl-9 py-2 text-sm w-56" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <FaBullhorn className="text-6xl mx-auto mb-4" />
              <p className="text-xl font-medium">No notices found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map(notice => (
                <div key={notice._id} className="card hover:border-blue-200 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                      <FaBullhorn className="text-blue-700 text-lg" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={priorityClass(notice.priority)}>{notice.priority}</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{notice.category}</span>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 ml-auto">
                          <FaCalendarAlt className="text-xs" />
                          {new Date(notice.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </div>
                      <h3 className="font-bold text-gray-800 text-lg mb-2">{notice.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{notice.content}</p>
                    </div>
                    {notice.file && (
                      <a href={`http://localhost:5000/uploads/${notice.file}`} target="_blank" rel="noreferrer"
                        className="flex-shrink-0 btn-outline text-xs py-1.5 px-3">
                        <FaDownload className="text-xs" /> File
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Notices;
