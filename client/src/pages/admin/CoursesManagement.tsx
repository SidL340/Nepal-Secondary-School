import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Course } from '../../types';
import { toast } from 'react-toastify';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaBookOpen, FaImage } from 'react-icons/fa';

const API = 'http://localhost:5000';
const LEVELS = ['Primary', 'Secondary', 'Higher Secondary'];

const blank = { title: '', description: '', duration: '', level: 'Secondary' as const, fees: '', subjects: '', isActive: true };

const CoursesManagement: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [form, setForm] = useState<any>(blank);
  const [image, setImage] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => adminService.getCourses().then(setCourses).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm(blank); setImage(null); setShowForm(true); };
  const openEdit = (c: Course) => {
    setEditing(c);
    setForm({ ...c, subjects: (c.subjects || []).join(', ') });
    setImage(null); setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (k !== 'subjects') fd.append(k, v as string); });
      fd.append('subjects', form.subjects);
      if (image) fd.append('image', image);
      if (editing?._id) await adminService.updateCourse(editing._id, fd);
      else await adminService.createCourse(fd);
      toast.success(editing ? 'Course updated!' : 'Course added!');
      setShowForm(false); load();
    } catch { toast.error('Failed to save course'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this course?')) return;
    try { await adminService.deleteCourse(id); toast.success('Course deleted'); load(); }
    catch { toast.error('Failed to delete'); }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="spinner"></div></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Courses Management</h2>
          <p className="text-gray-500 text-sm">{courses.length} course(s) total</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><FaPlus /> Add Course</button>
      </div>

      {/* Table */}
      <div className="admin-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="table-header">
              <tr>
                <th className="px-4 py-3 text-left">Course</th>
                <th className="px-4 py-3 text-left">Level</th>
                <th className="px-4 py-3 text-left">Duration</th>
                <th className="px-4 py-3 text-left">Fees</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-gray-400">No courses yet. Click "Add Course" to begin.</td></tr>
              ) : courses.map(c => (
                <tr key={c._id} className="table-row">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {c.image ? (
                        <img src={`${API}/uploads/${c.image}`} alt={c.title} className="w-10 h-10 rounded-lg object-cover" />
                      ) : (
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"><FaBookOpen className="text-blue-500" /></div>
                      )}
                      <div>
                        <div className="font-semibold text-gray-800 text-sm">{c.title}</div>
                        <div className="text-gray-400 text-xs line-clamp-1">{c.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">{c.level}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{c.duration || '-'}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{c.fees || '-'}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${c.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {c.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => openEdit(c)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><FaEdit /></button>
                      <button onClick={() => handleDelete(c._id!)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><FaTrash /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={e => e.target === e.currentTarget && setShowForm(false)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-bold">{editing ? 'Edit Course' : 'Add New Course'}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-xl"><FaTimes /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Title *</label>
                <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="Course title" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Description *</label>
                <textarea required rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="textarea-field" placeholder="Course description" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Level</label>
                  <select value={form.level} onChange={e => setForm({ ...form, level: e.target.value })} className="select-field">
                    {LEVELS.map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Duration</label>
                  <input value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="input-field" placeholder="e.g. 2 years" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Annual Fees</label>
                <input value={form.fees} onChange={e => setForm({ ...form, fees: e.target.value })} className="input-field" placeholder="e.g. NPR 15,000" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Subjects (comma-separated)</label>
                <input value={form.subjects} onChange={e => setForm({ ...form, subjects: e.target.value })} className="input-field" placeholder="Math, Science, English" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block"><FaImage className="inline mr-1" />Course Image</label>
                <input type="file" accept="image/*" onChange={e => setImage(e.target.files?.[0] || null)} className="input-field text-sm" />
                {editing?.image && !image && (
                  <img src={`${API}/uploads/${editing.image}`} alt="" className="w-20 h-20 object-cover rounded-xl mt-2" />
                )}
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="isActive" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="rounded" />
                <label htmlFor="isActive" className="text-sm font-medium text-gray-700">Active (visible on website)</label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 btn-outline">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 btn-primary">
                  {saving ? <span className="spinner-sm"></span> : (editing ? 'Update Course' : 'Add Course')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursesManagement;
