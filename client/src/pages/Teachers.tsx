import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { schoolService } from '../services/schoolService';
import { Teacher } from '../types';
import { FaChalkboardTeacher, FaEnvelope, FaPhone, FaSearch } from 'react-icons/fa';

const API = 'http://localhost:5000';

const Teachers: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [filtered, setFiltered] = useState<Teacher[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    schoolService.getTeachers().then(d => { setTeachers(d); setFiltered(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!search) { setFiltered(teachers); return; }
    const q = search.toLowerCase();
    setFiltered(teachers.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.position.toLowerCase().includes(q) ||
      t.qualification.toLowerCase().includes(q) ||
      (t.subjects || []).some(s => s.toLowerCase().includes(q))
    ));
  }, [search, teachers]);

  if (loading) return <div className="flex justify-center items-center h-96"><div className="spinner"></div></div>;

  return (
    <div className="flex-grow">
      <div className="page-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Teachers</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Meet the dedicated educators who inspire and guide our students every day.</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span><span className="text-white">Teachers</span>
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Search */}
          <div className="flex justify-end mb-8">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input type="text" placeholder="Search teachers..." value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-9 pr-4 py-2 w-64 text-sm" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <FaChalkboardTeacher className="text-6xl mx-auto mb-4" />
              <p className="text-xl font-medium">No teachers found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(teacher => (
                <div key={teacher._id} className="card-hover text-center group overflow-hidden">
                  {/* Photo */}
                  <div className="w-28 h-28 mx-auto mb-4 relative">
                    {teacher.photo ? (
                      <img src={`${API}/uploads/${teacher.photo}`} alt={teacher.name}
                        className="w-28 h-28 rounded-2xl object-cover shadow-md group-hover:shadow-lg transition-shadow" />
                    ) : (
                      <div className="w-28 h-28 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center shadow-md">
                        <FaChalkboardTeacher className="text-blue-400 text-4xl" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{teacher.name}</h3>
                  <p className="text-blue-700 font-semibold text-sm mb-1">{teacher.position}</p>
                  <p className="text-gray-500 text-xs mb-3">{teacher.qualification}</p>
                  {teacher.experience && (
                    <p className="text-xs text-gray-400 mb-3">{teacher.experience} experience</p>
                  )}
                  {teacher.subjects && teacher.subjects.length > 0 && (
                    <div className="flex flex-wrap gap-1 justify-center mb-4">
                      {teacher.subjects.slice(0, 3).map((s, i) => (
                        <span key={i} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{s}</span>
                      ))}
                    </div>
                  )}
                  {teacher.bio && (
                    <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-3">{teacher.bio}</p>
                  )}
                  {(teacher.email || teacher.phone) && (
                    <div className="pt-4 border-t border-gray-100 space-y-1.5">
                      {teacher.email && (
                        <a href={`mailto:${teacher.email}`}
                          className="flex items-center justify-center gap-1.5 text-xs text-gray-500 hover:text-blue-700 transition-colors">
                          <FaEnvelope className="text-blue-400" />{teacher.email}
                        </a>
                      )}
                      {teacher.phone && (
                        <a href={`tel:${teacher.phone}`}
                          className="flex items-center justify-center gap-1.5 text-xs text-gray-500 hover:text-blue-700 transition-colors">
                          <FaPhone className="text-blue-400" />{teacher.phone}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Teachers;
