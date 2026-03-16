import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { schoolService } from '../services/schoolService';
import { Course } from '../types';
import { FaBookOpen, FaSearch, FaFilter } from 'react-icons/fa';

const API = 'http://localhost:5000';
const LEVELS = ['All', 'Primary', 'Secondary', 'Higher Secondary'];

const Courses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filtered, setFiltered] = useState<Course[]>([]);
  const [activeLevel, setActiveLevel] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    schoolService.getCourses().then(d => { setCourses(d); setFiltered(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let data = courses;
    if (activeLevel !== 'All') data = data.filter(c => c.level === activeLevel);
    if (search) data = data.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase()));
    setFiltered(data);
  }, [activeLevel, search, courses]);

  if (loading) return <div className="flex justify-center items-center h-96"><div className="spinner"></div></div>;

  return (
    <div className="flex-grow">
      <div className="page-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Courses</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Explore the wide range of courses we offer for students at all levels.</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span><span className="text-white">Courses</span>
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
            <div className="flex gap-2 flex-wrap">
              {LEVELS.map(level => (
                <button key={level}
                  onClick={() => setActiveLevel(level)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeLevel === level ? 'bg-blue-800 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-700'}`}>
                  <FaFilter className="inline mr-1.5 text-xs" />{level}
                </button>
              ))}
            </div>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input type="text" placeholder="Search courses..." value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-9 pr-4 py-2 w-64 text-sm" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <FaBookOpen className="text-6xl mx-auto mb-4" />
              <p className="text-xl font-medium">No courses found</p>
              <p className="text-sm mt-2">Try changing your filter or search term.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map(course => (
                <div key={course._id} className="card-hover overflow-hidden">
                  {course.image ? (
                    <img src={`${API}/uploads/${course.image}`} alt={course.title}
                      className="w-full h-48 object-cover rounded-xl mb-5" />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl mb-5 flex items-center justify-center">
                      <FaBookOpen className="text-blue-400 text-5xl" />
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{course.level}</span>
                    {course.duration && <span className="text-xs text-gray-500">{course.duration}</span>}
                  </div>
                  <h3 className="font-bold text-xl text-gray-800 mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{course.description}</p>
                  {course.subjects && course.subjects.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Subjects</p>
                      <div className="flex flex-wrap gap-1.5">
                        {course.subjects.map((s, i) => (
                          <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{s}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {course.fees && (
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-sm text-gray-500">Annual Fee</span>
                      <span className="font-bold text-amber-600">{course.fees}</span>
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

export default Courses;
