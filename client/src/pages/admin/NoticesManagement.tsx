import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Notice } from '../../types';
import { toast } from 'react-toastify';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaBullhorn } from 'react-icons/fa';

const CATEGORIES = ['General', 'Exam', 'Holiday', 'Event', 'Admission', 'Result'];
const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];

const blank = {
  title: '', content: '', category: 'General', priority: 'Medium',
  isSplash: false, publishDate: new Date().toISOString().split('T')[0], expiryDate: '', isActive: true
};

const NoticesManagement: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Notice | null>(null);
  const [form, setForm] = useState<any>(blank);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => adminService.getNotices().then(setNotices).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm(blank); setFile(null); setShowForm(true); };
  const openEdit = (n: Notice) => {
    setEditing(n);
    setForm({ ...n, publishDate: n.publishDate?.split('T')[0] || blank.publishDate, expiryDate: n.expiryDate?.split('T')[0] || '' });
    setFile(null); setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
      if (file) fd.append('file', file);
      if (editing?._id) await adminService.updateNotice(editing._id, fd);
      else await adminService.createNotice(fd);
      toast.success(editing ? 'Notice updated!' : 'Notice posted!');
      setShowForm(false); load();
    } catch { toast.error('Failed to save notice'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this notice?')) return;
    try { await adminService.deleteNotice(id); toast.success('Notice deleted'); load(); }
    catch { toast.error('Failed to delete'); }
  };

  const priorityClass = (p: string) => {
    if (p === 'Urgent') return 'badge-urgent';
    if (p === 'High') return 'badge-high';
    if (p === 'Medium') return 'badge-medium';
    return 'badge-low';
  };

  if (loading) return <div className="flex justify-center py-20"><div className="spinner"></div></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Notices Management</h2>
          <p className="text-gray-500 text-sm">{notices.length} notice(s) total</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><FaPlus /> Post Notice</button>
      </div>

      <div className="admin-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="table-header">
              <tr>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Priority</th>
                <th className="px-4 py-3 text-left">Splash</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {notices.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-12 text-gray-400">No notices yet.</td></tr>
              ) : notices.map(n => (
                <tr key={n._id} className="table-row">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <FaBullhorn className="text-blue-500 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-gray-800 text-sm">{n.title}</div>
                        <div className="text-gray-400 text-xs line-clamp-1">{n.content.substring(0, 60)}...</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{n.category}</span></td>
                  <td className="px-4 py-3"><span className={priorityClass(n.priority)}>{n.priority}</span></td>
                  <td className="px-4 py-3">
                    {n.isSplash ? <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-semibold">Yes</span>
                      : <span className="text-xs text-gray-400">No</span>}
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600">{new Date(n.publishDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${n.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {n.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => openEdit(n)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><FaEdit /></button>
                      <button onClick={() => handleDelete(n._id!)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"><FaTrash /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={e => e.target === e.currentTarget && setShowForm(false)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-bold">{editing ? 'Edit Notice' : 'Post New Notice'}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-xl"><FaTimes /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Title *</label>
                <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="Notice title" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Content *</label>
                <textarea required rows={4} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} className="textarea-field" placeholder="Notice content..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Category</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="select-field">
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Priority</label>
                  <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })} className="select-field">
                    {PRIORITIES.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Publish Date *</label>
                  <input type="date" required value={form.publishDate} onChange={e => setForm({ ...form, publishDate: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Expiry Date</label>
                  <input type="date" value={form.expiryDate} onChange={e => setForm({ ...form, expiryDate: e.target.value })} className="input-field" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Attachment (PDF/Image)</label>
                <input type="file" onChange={e => setFile(e.target.files?.[0] || null)} className="input-field text-sm" />
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.isSplash} onChange={e => setForm({ ...form, isSplash: e.target.checked })} className="rounded" />
                  <span className="text-sm font-medium text-gray-700">Show as Splash (popup)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="rounded" />
                  <span className="text-sm font-medium text-gray-700">Active</span>
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 btn-outline">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 btn-primary">
                  {saving ? <span className="spinner-sm"></span> : (editing ? 'Update Notice' : 'Post Notice')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoticesManagement;
