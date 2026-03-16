import React, { useEffect, useState } from 'react';
import { schoolService } from '../services/schoolService';
import { Notice } from '../types';
import { FaTimes, FaBullhorn, FaCalendarAlt, FaExclamationTriangle } from 'react-icons/fa';

const SEEN_KEY = 'nss_seen_notices';

const SplashNotice: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    fetchSplashNotices();
  }, []);

  const fetchSplashNotices = async () => {
    try {
      const data = await schoolService.getSplashNotices();
      if (data.length === 0) return;

      const seenRaw = localStorage.getItem(SEEN_KEY);
      const seenIds: string[] = seenRaw ? JSON.parse(seenRaw) : [];
      const unseen = data.filter(n => n._id && !seenIds.includes(n._id));

      if (unseen.length > 0) {
        setNotices(unseen);
        setVisible(true);
      }
    } catch (e) { /* silent */ }
  };

  useEffect(() => {
    if (!visible) return;
    if (countdown <= 0) { handleClose(); return; }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [visible, countdown]);

  const handleClose = () => {
    // Mark all as seen
    const ids = notices.map(n => n._id).filter(Boolean) as string[];
    const seenRaw = localStorage.getItem(SEEN_KEY);
    const seenIds: string[] = seenRaw ? JSON.parse(seenRaw) : [];
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seenIds, ...ids]));
    setVisible(false);
  };

  const handleNext = () => {
    if (currentIndex < notices.length - 1) {
      setCurrentIndex(i => i + 1);
      setCountdown(10);
    } else {
      handleClose();
    }
  };

  if (!visible || notices.length === 0) return null;

  const notice = notices[currentIndex];
  const priorityColor =
    notice.priority === 'Urgent' ? 'bg-red-600' :
    notice.priority === 'High' ? 'bg-orange-500' :
    notice.priority === 'Medium' ? 'bg-yellow-500' : 'bg-blue-600';

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 splash-overlay">
      <div className="splash-modal relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className={`${priorityColor} px-6 py-4 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            {notice.priority === 'Urgent' ? (
              <FaExclamationTriangle className="text-white text-xl animate-bounce" />
            ) : (
              <FaBullhorn className="text-white text-xl" />
            )}
            <div>
              <span className="text-white font-bold text-lg">Notice</span>
              <span className="ml-2 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                {notice.priority}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
              {countdown}
            </div>
            <button onClick={handleClose} className="text-white hover:bg-white/20 rounded-lg p-1.5 transition-colors">
              <FaTimes className="text-lg" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {notices.length > 1 && (
            <div className="flex gap-1.5 mb-4">
              {notices.map((_, i) => (
                <div key={i} className={`h-1 flex-1 rounded-full ${i <= currentIndex ? priorityColor : 'bg-gray-200'}`} />
              ))}
            </div>
          )}
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            {notice.category}
          </span>
          <h3 className="text-xl font-bold text-gray-800 mb-3">{notice.title}</h3>
          <p className="text-gray-600 leading-relaxed mb-4 whitespace-pre-wrap">{notice.content}</p>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <FaCalendarAlt className="text-xs" />
            <span>Published: {new Date(notice.publishDate).toLocaleDateString('en-US', {
              year: 'numeric', month: 'long', day: 'numeric'
            })}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex items-center justify-between">
          <button onClick={handleClose} className="text-sm text-gray-500 hover:text-gray-700 transition-colors font-medium">
            Dismiss All
          </button>
          <div className="flex gap-2">
            {notice.file && (
              <a
                href={`http://localhost:5000/uploads/${notice.file}`}
                target="_blank" rel="noreferrer"
                className="btn-outline text-sm py-2 px-4"
              >
                View File
              </a>
            )}
            <button onClick={handleNext} className="btn-primary text-sm py-2 px-5">
              {currentIndex < notices.length - 1 ? `Next (${notices.length - currentIndex - 1} more)` : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplashNotice;
