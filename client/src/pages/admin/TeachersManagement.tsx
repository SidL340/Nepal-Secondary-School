import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Teacher } from '../../types';
import { toast } from 'react-toastify';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaChalkboardTeacher, FaImage } from 'react-icons/fa';

const API = 'http://localhost:5000';

const blank = { name: '', position: '', qualification: '', experience: '', subjects: '', email: '', phone: '', bio: '', order: 0, isActive: true };

const TeachersManagement: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Teacher | null>(null);
  const [form, setForm] = useState<any>(blank);
  const [photo, setPhoto] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => adminService.getTeachers().then(setTeachers).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm(blank); setPhoto(null); setShowForm(true); };
  const openEdit = (t: Teacher) => { setEditing(t); setForm({ ...t, subjects: (t.subjects || []).join(', ') }); setPhoto(null); setShowForm(true); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (k !== 'subjects') fd.append(k, String(v)); });
      fd.append('subjects', form.subjects);
      if (photo) fd.append('photo', photo);
      if (editing?._id) await adminService.updateTeacher(editing._id, fd);
      else await adminService.createTeacher(fd);
      toast.success(editing ? 'Teacher updated!' : 'Teacher added!');
      setShowForm(false); load();
    } catch { toast.error('Failed to save teacher'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this teacher?')) return;
    try { await adminService.deleteTeacher(id); toast.success('Teacher deleted'); load(); }
    catch { toast.error('Failed to delete'); }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="spinner"></div></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Teachers Management</h2>
          <p className="text-gray-500 text-sm">{teachers.length} teacher(s) total</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><FaPlus /> Add Teacher</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.length === 0 ? (
          <div className="col-span-3 text-center py-20 text-gray-400">
            <FaChalkboardTeacher className="text-6xl mx-auto mb-4" />
            <p>No teachers yet. Click "Add Teacher" to begin.</p>
          </div>
        ) : teachers.map(t => (
          <div key={t._id} className="admin-card text-center group">
            {t.photo ? (
              <img src={`${API}/uploads/${t.photo}`} alt={t.name} className="w-20 h-20 rounded-2xl mx-auto mb-3 object-cover shadow" />
            ) : (
              <div className="w-20 h-20 bg-blue-100 rounded-2xl mx-auto mb-3 flex items-center justify-center">
                <FaChalkboardTeacher className="text-blue-400 text-3xl" />
              </div>
            )}
            <h3 className="font-bold text-gray-800">{t.name}</h3>
            <p className="text-blue-600 text-sm font-medium mt-0.5">{t.position}</p>
            <p className="text-gray-500 text-xs mt-0.5">{t.qualification}</p>
            {t.experience && <p className="text-gray-400 text-xs mt-0.5">{t.experience}</p>}
            {t.subjects && t.subjects.length > 0 && (
              <div className="flex flex-wrap gap-1 justify-center mt-2">
                {t.subjects.slice(0, 2).map((s, i) => (
                  <span key={i} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            )}
            <span className={`inline-block mt-2 text-xs px-2.5 py-1 rounded-full font-semibold ${t.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
              {t.isActive ? 'Active' : 'Inactive'}
            </span>
            <div className="flex gap-2 mt-4">
              <button onClick={() => openEdit(t)} className="flex-1 btn-outline text-xs py-1.5"><FaEdit /> Edit</button>
              <button onClick={() => handleDelete(t._id!)} className="btn-danger text-xs py-1.5 px-3"><FaTrash /></button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={e => e.target === e.currentTarget && setShowForm(false)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-bold">{editing ? 'Edit Teacher' : 'Add New Teacher'}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-xl"><FaTimes /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Full Name *</label>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Teacher name" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Position *</label>
                  <input required value={form.position} onChange={e => setForm({ ...form, position: e.target.value })} className="input-field" placeholder="e.g. Math Teacher" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Qualification *</label>
                  <input required value={form.qualification} onChange={e => setForm({ ...form, qualification: e.target.value })} className="input-field" placeholder="e.g. M.Sc. Math" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Experience</label>
                  <input value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} className="input-field" placeholder="e.g. 10 years" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Subjects (comma-separated)</label>
                <input value={form.subjects} onChange={e => setForm({ ...form, subjects: e.target.value })} className="input-field" placeholder="Math, Statistics" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Email</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input-field" placeholder="email@school.edu" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Phone</label>
                  <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="input-field" placeholder="+977-XXXXXXXXX" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Bio</label>
                <textarea rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} className="textarea-field" placeholder="Short bio..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Display Order</label>
                  <input type="number" value={form.order} onChange={e => setForm({ ...form, order: Number(e.target.value) })} className="input-field" />
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="rounded" />
                    <span className="text-sm font-medium text-gray-700">Active</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block"><FaImage className="inline mr-1" />Photo</label>
                <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files?.[0] || null)} className="input-field text-sm" />
                {editing?.photo && !photo && (
                  <img src={`${API}/uploads/${editing.photo}`} alt="" className="w-16 h-16 object-cover rounded-xl mt-2" />
                )}
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 btn-outline">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 btn-primary">
                  {saving ? <span className="spinner-sm"></span> : (editing ? 'Update' : 'Add Teacher')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeachersManagement;
