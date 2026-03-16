import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { schoolService } from '../services/schoolService';
import { Event } from '../types';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaSearch } from 'react-icons/fa';

const API = 'http://localhost:5000';
const CATEGORIES = ['All', 'Academic', 'Cultural', 'Sports', 'Meeting', 'Celebration'];

const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [filtered, setFiltered] = useState<Event[]>([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    schoolService.getEvents().then(d => { setEvents(d); setFiltered(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let data = events;
    if (category !== 'All') data = data.filter(e => e.category === category);
    if (search) data = data.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));
    setFiltered(data);
  }, [category, search, events]);

  const catColor: Record<string, string> = {
    Academic: 'bg-blue-100 text-blue-700',
    Cultural: 'bg-purple-100 text-purple-700',
    Sports: 'bg-green-100 text-green-700',
    Meeting: 'bg-gray-100 text-gray-700',
    Celebration: 'bg-amber-100 text-amber-700',
  };

  if (loading) return <div className="flex justify-center items-center h-96"><div className="spinner"></div></div>;

  return (
    <div className="flex-grow">
      <div className="page-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Events</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Stay updated with the latest school events and activities.</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white">Home</Link><span>/</span><span className="text-white">Events</span>
          </div>
        </div>
      </div>
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => setCategory(c)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${category === c ? 'bg-blue-800 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'}`}>
                  {c}
                </button>
              ))}
            </div>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input type="text" placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)}
                className="input-field pl-9 py-2 text-sm w-56" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <FaCalendarAlt className="text-6xl mx-auto mb-4" />
              <p className="text-xl font-medium">No events found</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map(event => (
                <div key={event._id} className="card-hover overflow-hidden">
                  {event.image ? (
                    <img src={`${API}/uploads/${event.image}`} alt={event.title}
                      className="w-full h-48 object-cover rounded-xl mb-4" />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-xl mb-4 flex items-center justify-center">
                      <FaCalendarAlt className="text-blue-400 text-5xl" />
                    </div>
                  )}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${catColor[event.category] || 'bg-gray-100 text-gray-600'}`}>
                      {event.category}
                    </span>
                    <div className="flex items-center gap-1 text-sm text-blue-700 font-semibold">
                      <FaCalendarAlt className="text-xs" />
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                  <h3 className="font-bold text-xl text-gray-800 mb-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">{event.description}</p>
                  <div className="space-y-1.5 pt-4 border-t border-gray-100">
                    {event.time && (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <FaClock className="text-xs text-amber-500" /> {event.time}
                      </div>
                    )}
                    {event.venue && (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <FaMapMarkerAlt className="text-xs text-red-500" /> {event.venue}
                      </div>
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

export default Events;
