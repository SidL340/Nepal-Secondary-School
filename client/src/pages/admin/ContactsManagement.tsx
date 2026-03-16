import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Contact } from '../../types';
import { toast } from 'react-toastify';
import { FaEnvelope, FaTrash, FaCheck, FaPhone, FaCalendarAlt, FaEye } from 'react-icons/fa';

const ContactsManagement: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Contact | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  const load = () => adminService.getContacts().then(setContacts).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleRead = async (id: string) => {
    try { await adminService.markContactAsRead(id); load(); }
    catch { toast.error('Failed to mark as read'); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this message?')) return;
    try { await adminService.deleteContact(id); toast.success('Message deleted'); setSelected(null); load(); }
    catch { toast.error('Failed to delete'); }
  };

  const filtered = contacts.filter(c => {
    if (filter === 'unread') return !c.isRead;
    if (filter === 'read') return c.isRead;
    return true;
  });

  const unreadCount = contacts.filter(c => !c.isRead).length;

  if (loading) return <div className="flex justify-center py-20"><div className="spinner"></div></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Contact Messages</h2>
          <p className="text-gray-500 text-sm">{contacts.length} messages · <span className="text-red-500 font-medium">{unreadCount} unread</span></p>
        </div>
        <div className="flex gap-2">
          {(['all', 'unread', 'read'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all capitalize ${filter === f ? 'bg-blue-800 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-2 space-y-3">
          {filtered.length === 0 ? (
            <div className="admin-card text-center py-10 text-gray-400">
              <FaEnvelope className="text-4xl mx-auto mb-3" /><p>No messages</p>
            </div>
          ) : filtered.map(c => (
            <div key={c._id}
              onClick={() => { setSelected(c); if (!c.isRead && c._id) handleRead(c._id); }}
              className={`admin-card cursor-pointer transition-all ${selected?._id === c._id ? 'border-blue-300 bg-blue-50' : ''} ${!c.isRead ? 'border-l-4 border-l-red-400' : ''}`}>
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${c.isRead ? 'bg-gray-100' : 'bg-red-100'}`}>
                  <FaEnvelope className={c.isRead ? 'text-gray-400' : 'text-red-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={`font-semibold text-sm truncate ${!c.isRead ? 'text-gray-900' : 'text-gray-600'}`}>{c.name}</h4>
                    <span className="text-xs text-gray-400 flex-shrink-0">{new Date(c.createdAt!).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{c.subject}</p>
                  <p className="text-xs text-gray-400 truncate mt-0.5">{c.message.substring(0, 60)}...</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-3">
          {selected ? (
            <div className="admin-card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{selected.subject}</h3>
                  <p className="text-gray-500 text-sm mt-0.5">
                    From: <strong>{selected.name}</strong> · {new Date(selected.createdAt!).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  {!selected.isRead && (
                    <button onClick={() => handleRead(selected._id!)} className="btn-success text-xs py-1.5 px-3">
                      <FaCheck /> Mark Read
                    </button>
                  )}
                  <button onClick={() => handleDelete(selected._id!)} className="btn-danger text-xs py-1.5 px-3">
                    <FaTrash />
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-4 mb-4 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <FaEnvelope className="text-blue-500" />
                  <a href={`mailto:${selected.email}`} className="text-blue-600 hover:underline">{selected.email}</a>
                </div>
                {selected.phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <FaPhone className="text-green-500" />
                    <a href={`tel:${selected.phone}`} className="text-gray-700">{selected.phone}</a>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <FaCalendarAlt className="text-gray-400" />
                  <span className="text-gray-600">{new Date(selected.createdAt!).toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-5">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>

              <div className="mt-4 flex gap-3">
                <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                  className="btn-primary text-sm py-2">
                  <FaEnvelope /> Reply via Email
                </a>
              </div>
            </div>
          ) : (
            <div className="admin-card text-center py-20 text-gray-400">
              <FaEye className="text-5xl mx-auto mb-4" />
              <p className="font-medium">Select a message to read</p>
              <p className="text-sm mt-1">Click any message from the list on the left</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactsManagement;
