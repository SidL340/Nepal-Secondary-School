import React, { useState, useEffect, useRef } from 'react';
import { adminService } from '../../services/adminService';
import { SchoolInfo as SchoolInfoType } from '../../types';
import {
  FaGraduationCap, FaSave, FaUpload, FaFacebook, FaTwitter,
  FaInstagram, FaYoutube, FaImage, FaTrash, FaPlus
} from 'react-icons/fa';
import { toast } from 'react-toastify';

const API = 'http://localhost:5000';

const SchoolInfoManagement: React.FC = () => {
  const [info, setInfo] = useState<SchoolInfoType>({
    name: 'Nepal Secondary School',
    address: 'Bishrampur Brindaban 02 Rautahat Nepal',
    phone: '', email: '', description: '', mission: '', vision: '',
    principalMessage: '', establishedYear: '', logo: '', images: [],
    socialLinks: { facebook: '', twitter: '', instagram: '', youtube: '' }
  });
  const [logo, setLogo] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const [savingGallery, setSavingGallery] = useState(false);
  const [activeTab, setActiveTab] = useState<'basic' | 'content' | 'social' | 'gallery'>('basic');
  const galleryRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    adminService.getSchoolInfo().then(d => { if (d) setInfo(d); }).catch(() => {});
  }, []);

  const setField = (field: keyof SchoolInfoType, val: any) => setInfo(i => ({ ...i, [field]: val }));
  const setSocial = (key: string, val: string) =>
    setInfo(i => ({ ...i, socialLinks: { ...i.socialLinks, [key]: val } }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', info.name);
      fd.append('address', info.address);
      fd.append('phone', info.phone || '');
      fd.append('email', info.email || '');
      fd.append('description', info.description || '');
      fd.append('mission', info.mission || '');
      fd.append('vision', info.vision || '');
      fd.append('principalMessage', info.principalMessage || '');
      fd.append('establishedYear', info.establishedYear || '');
      fd.append('socialLinks', JSON.stringify(info.socialLinks || {}));
      if (logo) fd.append('logo', logo);
      await adminService.updateSchoolInfo(fd);
      toast.success('School info updated successfully!');
      
      // Trigger refresh on home page
      window.dispatchEvent(new Event('refreshData'));
    } catch { toast.error('Failed to update school info'); }
    finally { setSaving(false); }
  };

  const handleGalleryUpload = async () => {
    if (galleryFiles.length === 0) return;
    setSavingGallery(true);
    try {
      const fd = new FormData();
      galleryFiles.forEach(f => fd.append('images', f));
      const updated = await (await import('../../services/api')).default.post('/admin/school-info/images', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setInfo(i => ({ ...i, images: updated.data.images }));
      setGalleryFiles([]);
      if (galleryRef.current) galleryRef.current.value = '';
      toast.success('Images uploaded!');
    } catch { toast.error('Failed to upload images'); }
    finally { setSavingGallery(false); }
  };

  const handleDeleteImage = async (filename: string) => {
    try {
      await (await import('../../services/api')).default.delete(`/admin/school-info/images/${filename}`);
      setInfo(i => ({ ...i, images: (i.images || []).filter(img => img !== filename) }));
      toast.success('Image deleted');
    } catch { toast.error('Failed to delete image'); }
  };

  const tabs = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'content', label: 'Content' },
    { id: 'social', label: 'Social Links' },
    { id: 'gallery', label: 'Gallery & Logo' },
  ] as const;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center">
          <FaGraduationCap className="text-lg" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">School Information</h2>
          <p className="text-gray-500 text-sm">Edit school details visible on the website</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === t.id ? 'bg-white shadow text-gray-800' : 'text-gray-500 hover:text-gray-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave}>
        {/* Basic Info */}
        {activeTab === 'basic' && (
          <div className="admin-card space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">School Name *</label>
                <input required value={info.name} onChange={e => setField('name', e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Established Year</label>
                <input value={info.establishedYear || ''} onChange={e => setField('establishedYear', e.target.value)} className="input-field" placeholder="e.g. 1979 BS" />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">Address *</label>
              <textarea required rows={2} value={info.address} onChange={e => setField('address', e.target.value)} className="textarea-field" />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Phone</label>
                <input value={info.phone || ''} onChange={e => setField('phone', e.target.value)} className="input-field" placeholder="+977-XX-XXXXXX" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Email</label>
                <input type="email" value={info.email || ''} onChange={e => setField('email', e.target.value)} className="input-field" placeholder="info@school.edu.np" />
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        {activeTab === 'content' && (
          <div className="admin-card space-y-5">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">School Description</label>
              <textarea rows={4} value={info.description || ''} onChange={e => setField('description', e.target.value)} className="textarea-field" placeholder="Write about the school..." />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Mission Statement</label>
                <textarea rows={4} value={info.mission || ''} onChange={e => setField('mission', e.target.value)} className="textarea-field" placeholder="School mission..." />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Vision Statement</label>
                <textarea rows={4} value={info.vision || ''} onChange={e => setField('vision', e.target.value)} className="textarea-field" placeholder="School vision..." />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">Principal's Message</label>
              <textarea rows={6} value={info.principalMessage || ''} onChange={e => setField('principalMessage', e.target.value)} className="textarea-field" placeholder="Message from the principal to be displayed on the website..." />
            </div>
          </div>
        )}

        {/* Social Links */}
        {activeTab === 'social' && (
          <div className="admin-card space-y-5">
            <p className="text-gray-500 text-sm">Enter full URLs for your school's social media pages.</p>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                <FaFacebook className="text-blue-600" /> Facebook
              </label>
              <input value={info.socialLinks?.facebook || ''} onChange={e => setSocial('facebook', e.target.value)} className="input-field" placeholder="https://facebook.com/yourpage" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                <FaTwitter className="text-sky-500" /> Twitter/X
              </label>
              <input value={info.socialLinks?.twitter || ''} onChange={e => setSocial('twitter', e.target.value)} className="input-field" placeholder="https://twitter.com/yourhandle" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                <FaInstagram className="text-pink-600" /> Instagram
              </label>
              <input value={info.socialLinks?.instagram || ''} onChange={e => setSocial('instagram', e.target.value)} className="input-field" placeholder="https://instagram.com/yourhandle" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                <FaYoutube className="text-red-600" /> YouTube
              </label>
              <input value={info.socialLinks?.youtube || ''} onChange={e => setSocial('youtube', e.target.value)} className="input-field" placeholder="https://youtube.com/yourchannel" />
            </div>
          </div>
        )}

        {/* Gallery & Logo */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            {/* Logo */}
            <div className="admin-card">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><FaImage /> School Logo</h3>
              <div className="flex items-center gap-6">
                {info.logo ? (
                  <img src={`${API}/uploads/${info.logo}`} alt="Logo" className="w-24 h-24 object-contain rounded-2xl border border-gray-100 shadow" />
                ) : (
                  <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
                    <FaGraduationCap className="text-4xl" />
                  </div>
                )}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Upload New Logo</label>
                  <input type="file" accept="image/*" onChange={e => setLogo(e.target.files?.[0] || null)} className="input-field text-sm" />
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG, SVG recommended. Max 2MB.</p>
                </div>
              </div>
            </div>

            {/* Gallery */}
            <div className="admin-card">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><FaImage /> School Gallery (Hero Slider)</h3>
              <div className="mb-4">
                <input ref={galleryRef} type="file" accept="image/*" multiple
                  onChange={e => setGalleryFiles(Array.from(e.target.files || []))}
                  className="input-field text-sm mb-2" />
                <p className="text-xs text-gray-400 mb-3">These images appear in the homepage slider.</p>
                {galleryFiles.length > 0 && (
                  <button type="button" onClick={handleGalleryUpload} disabled={savingGallery}
                    className="btn-success text-sm py-2">
                    {savingGallery ? <span className="spinner-sm"></span> : <><FaUpload /> Upload {galleryFiles.length} image(s)</>}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {(info.images || []).map((img, i) => (
                  <div key={i} className="relative group rounded-xl overflow-hidden aspect-video">
                    <img src={img.startsWith('http') ? img : `${API}/uploads/${img}`} alt="" className="w-full h-full object-cover" />
                    <button type="button" onClick={() => handleDeleteImage(img)}
                      className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs">
                      <FaTrash />
                    </button>
                  </div>
                ))}
                {(info.images || []).length === 0 && (
                  <div className="col-span-4 text-center py-8 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
                    <FaPlus className="text-3xl mx-auto mb-2" />
                    <p>No gallery images yet. Upload above.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end mt-6">
          <button type="submit" disabled={saving} className="btn-primary px-8 py-3">
            {saving ? <span className="spinner-sm"></span> : <><FaSave /> Save Changes</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SchoolInfoManagement;
