import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Event } from '../../types';
import { toast } from 'react-toastify';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const API = 'http://localhost:5000';
const CATEGORIES = ['Academic', 'Cultural', 'Sports', 'Meeting', 'Celebration'];

const blank = { title: '', description: '', date: new Date().toISOString().split('T')[0], time: '', venue: '', category: 'Academic', isActive: true };

const EventsManagement: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Event | null>(null);
  const [form, setForm] = useState<any>(blank);
  const [image, setImage] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => adminService.getEvents().then(setEvents).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm(blank); setImage(null); setShowForm(true); };
  const openEdit = (ev: Event) => {
    setEditing(ev);
    setForm({ ...ev, date: ev.date?.split('T')[0] || blank.date });
    setImage(null); setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
      if (image) fd.append('image', image);
      if (editing?._id) await adminService.updateEvent(editing._id, fd);
      else await adminService.createEvent(fd);
      toast.success(editing ? 'Event updated!' : 'Event added!');
      setShowForm(false); load();
    } catch { toast.error('Failed to save event'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this event?')) return;
    try { await adminService.deleteEvent(id); toast.success('Event deleted'); load(); }
    catch { toast.error('Failed to delete'); }
  };

  const catColor: Record<string, string> = {
    Academic: 'bg-blue-100 text-blue-700', Cultural: 'bg-purple-100 text-purple-700',
    Sports: 'bg-green-100 text-green-700', Meeting: 'bg-gray-100 text-gray-700', Celebration: 'bg-amber-100 text-amber-700',
  };

  if (loading) return <div className="flex justify-center py-20"><div className="spinner"></div></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Events Management</h2>
          <p className="text-gray-500 text-sm">{events.length} event(s) total</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><FaPlus /> Add Event</button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.length === 0 ? (
          <div className="col-span-3 text-center py-20 text-gray-400">
            <FaCalendarAlt className="text-6xl mx-auto mb-4" /><p>No events yet.</p>
          </div>
        ) : events.map(ev => (
          <div key={ev._id} className="admin-card overflow-hidden">
            {ev.image && (
              <img src={`${API}/uploads/${ev.image}`} alt={ev.title} className="w-full h-36 object-cover rounded-xl mb-4" />
            )}
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${catColor[ev.category] || 'bg-gray-100 text-gray-600'}`}>{ev.category}</span>
              <span className="text-xs text-blue-600 font-semibold ml-auto">
                {new Date(ev.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <h3 className="font-bold text-gray-800 mb-1">{ev.title}</h3>
            <p className="text-gray-500 text-xs mb-3 line-clamp-2">{ev.description}</p>
            {ev.venue && <p className="text-xs text-gray-400 flex items-center gap-1 mb-3"><FaMapMarkerAlt className="text-red-400" />{ev.venue}</p>}
            <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${ev.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
              {ev.isActive ? 'Active' : 'Inactive'}
            </span>
            <div className="flex gap-2 mt-4">
              <button onClick={() => openEdit(ev)} className="flex-1 btn-outline text-xs py-1.5"><FaEdit /> Edit</button>
              <button onClick={() => handleDelete(ev._id!)} className="btn-danger text-xs py-1.5 px-3"><FaTrash /></button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={e => e.target === e.currentTarget && setShowForm(false)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-bold">{editing ? 'Edit Event' : 'Add New Event'}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-xl"><FaTimes /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Event Title *</label>
                <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="Event title" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Description *</label>
                <textarea required rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="textarea-field" placeholder="Event description..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Date *</label>
                  <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Time</label>
                  <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} className="input-field" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Venue</label>
                  <input value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })} className="input-field" placeholder="Event venue" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Category</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="select-field">
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Event Image</label>
                <input type="file" accept="image/*" onChange={e => setImage(e.target.files?.[0] || null)} className="input-field text-sm" />
                {editing?.image && !image && (
                  <img src={`${API}/uploads/${editing.image}`} alt="" className="w-20 h-20 object-cover rounded-xl mt-2" />
                )}
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="rounded" />
                <span className="text-sm font-medium text-gray-700">Active</span>
              </label>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 btn-outline">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 btn-primary">
                  {saving ? <span className="spinner-sm"></span> : (editing ? 'Update Event' : 'Add Event')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsManagement;
