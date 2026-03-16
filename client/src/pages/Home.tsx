import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';
import { schoolService } from '../services/schoolService';
import { SchoolInfo, Course, Teacher, Notice, Event } from '../types';
import {
  FaGraduationCap, FaChalkboardTeacher, FaBullhorn, FaCalendarAlt,
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowRight, FaUsers,
  FaBookOpen, FaLaptop, FaExternalLinkAlt
} from 'react-icons/fa';

const API = 'http://localhost:5000';

const Home: React.FC = () => {
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  // Add refresh functionality
  useEffect(() => {
    const handleRefresh = () => {
      console.log('Refreshing data...');
      fetchData();
    };

    // Listen for custom refresh event
    window.addEventListener('refreshData', handleRefresh);
    
    return () => {
      window.removeEventListener('refreshData', handleRefresh);
    };
  }, []);

  const fetchData = async () => {
    try {
      const [si, c, t, n, e] = await Promise.all([
        schoolService.getSchoolInfo(),
        schoolService.getCourses(),
        schoolService.getTeachers(),
        schoolService.getNotices(),
        schoolService.getEvents(),
      ]);
      console.log('School Info fetched:', si); // Debug log
      setSchoolInfo(si); setCourses(c.slice(0, 3)); setTeachers(t.slice(0, 4));
      setNotices(n.slice(0, 3)); setEvents(e.slice(0, 3));
    } catch (e) { 
      console.error('Error fetching data:', e); 
    }
    finally { setLoading(false); }
  };

  const sliderSettings = {
    dots: false, 
    infinite: true, 
    speed: 800, 
    slidesToShow: 1, 
    slidesToScroll: 1,
    autoplay: true, 
    autoplaySpeed: 3000, 
    fade: false, 
    cssEase: 'ease-in-out',
    arrows: false,
    adaptiveHeight: false,
    pauseOnHover: false,
    useTransform: true,
  };

  const heroImages = schoolInfo?.images?.length
    ? schoolInfo.images
    : []; // No default images - only show uploaded ones

  console.log('Hero images loaded:', heroImages.length, heroImages); // Debug log

  const stats = [
    { icon: <FaGraduationCap />, label: 'Quality Education', sub: 'Excellence in learning', color: 'bg-blue-100 text-blue-700' },
    { icon: <FaChalkboardTeacher />, label: 'Expert Teachers', sub: 'Dedicated faculty', color: 'bg-amber-100 text-amber-700' },
    { icon: <FaUsers />, label: 'Strong Community', sub: 'Growing together', color: 'bg-green-100 text-green-700' },
    { icon: <FaBullhorn />, label: 'Latest Updates', sub: 'Stay informed', color: 'bg-purple-100 text-purple-700' },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[420px] md:h-[580px]">
        {heroImages.length > 0 ? (
          // Show slider if images exist
          <div className="absolute inset-0 overflow-hidden">
            <Slider {...sliderSettings}>
              {heroImages.map((image, index) => (
                <div key={index} className="relative h-[420px] md:h-[580px]">
                  <img
                    src={image.startsWith('http') ? image : `${API}/uploads/${image}`}
                    alt={`School ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-950/50 via-blue-900/40 to-blue-950/70 flex items-center justify-center">
                    <div className="text-center text-white px-4 animate-fade-up">
                      <div className="inline-flex items-center gap-2 bg-amber-500/90 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-5 tracking-wide uppercase">
                        <FaGraduationCap /> Established School of Rautahat
                      </div>
                      <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-xl">
                        {schoolInfo?.name || 'Nepal Secondary School'}
                      </h1>
                      <p className="text-lg md:text-2xl mb-8 text-blue-100 drop-shadow-md">
                        {schoolInfo?.address || 'Bishrampur Brindaban 02, Rautahat, Nepal'}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/about" className="btn-primary text-base px-8 py-3 animate-pulse-glow">
                          Discover More <FaArrowRight className="text-sm" />
                        </Link>
                        <Link to="/contact" className="glass-card px-8 py-3 text-white font-semibold hover:bg-white/20 transition-all text-base">
                          Contact Us
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        ) : (
          // Show gradient background if no images
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-950/50 via-blue-900/40 to-blue-950/70 flex items-center justify-center">
              <div className="text-center text-white px-4 animate-fade-up">
                <div className="inline-flex items-center gap-2 bg-amber-500/90 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-5 tracking-wide uppercase">
                  <FaGraduationCap /> Established School of Rautahat
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-xl">
                  {schoolInfo?.name || 'Nepal Secondary School'}
                </h1>
                <p className="text-lg md:text-2xl mb-8 text-blue-100 drop-shadow-md">
                  {schoolInfo?.address || 'Bishrampur Brindaban 02, Rautahat, Nepal'}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/about" className="btn-primary text-base px-8 py-3 animate-pulse-glow">
                    Discover More <FaArrowRight className="text-sm" />
                  </Link>
                  <Link to="/contact" className="glass-card px-8 py-3 text-white font-semibold hover:bg-white/20 transition-all text-base">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Notice Ticker */}
      {notices.length > 0 && (
        <div className="bg-blue-800 text-white py-2.5 overflow-hidden">
          <div className="flex items-center">
            <div className="bg-amber-500 px-4 py-1 font-bold text-sm flex-shrink-0 flex items-center gap-2">
              <FaBullhorn /> NOTICE
            </div>
            <div className="overflow-hidden flex-1 ml-4">
              <div className="ticker-text whitespace-nowrap text-sm">
                {notices.map(n => `📢 ${n.title}`).join('   ·   ')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Bar */}
      <section className="bg-white py-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center group">
                <div className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl group-hover:scale-110 transition-transform`}>
                  {s.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-sm md:text-base">{s.label}</h3>
                <p className="text-gray-500 text-xs md:text-sm">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Who We Are</span>
              <h2 className="section-title mt-2">Welcome to {schoolInfo?.name || 'Nepal Secondary School'}</h2>
              <div className="section-divider-left"></div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {schoolInfo?.description || 'Nepal Secondary School is a premier educational institution committed to providing quality education that nurtures the intellectual, social, and emotional growth of our students. Our dedicated faculty and modern facilities create an environment where students can thrive.'}
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100">
                  <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FaBookOpen className="text-sm" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-0.5">Our Mission</h4>
                    <p className="text-gray-600 text-sm">{schoolInfo?.mission || 'To provide holistic education that empowers students to become responsible citizens and lifelong learners.'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100">
                  <div className="w-8 h-8 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FaGraduationCap className="text-sm" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-0.5">Our Vision</h4>
                    <p className="text-gray-600 text-sm">{schoolInfo?.vision || 'To be a leading educational institution that fosters excellence, innovation, and character development.'}</p>
                  </div>
                </div>
              </div>
              <Link to="/about" className="btn-primary">
                About Our School <FaArrowRight />
              </Link>
            </div>
            <div className="relative">
              {schoolInfo?.logo ? (
                <img
                  src={`${API}/uploads/${schoolInfo.logo}`}
                  alt="School Logo"
                  className="w-full max-w-sm mx-auto rounded-3xl shadow-2xl"
                />
              ) : (
                <div className="w-full max-w-sm mx-auto rounded-3xl bg-gradient-to-br from-blue-800 to-blue-950 h-72 flex items-center justify-center shadow-2xl">
                  <div className="text-center text-white">
                    <FaGraduationCap className="text-7xl mx-auto mb-4 text-amber-400" />
                    <p className="font-bold text-xl">Nepal Secondary School</p>
                    <p className="text-blue-200 text-sm mt-1">Est. Rautahat, Nepal</p>
                  </div>
                </div>
              )}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-500 rounded-2xl opacity-20 blur-xl"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-blue-500 rounded-full opacity-20 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      {schoolInfo?.principalMessage && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Leadership</span>
              <h2 className="section-title mt-2 text-center">Message from the Principal</h2>
              <div className="section-divider"></div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 md:p-12 border border-blue-100 relative">
                <div className="text-5xl text-blue-200 font-serif leading-none mb-4">"</div>
                <p className="text-gray-700 text-lg leading-relaxed mb-4 italic">{schoolInfo.principalMessage}</p>
                <div className="text-5xl text-blue-200 font-serif leading-none text-right">"</div>
                <div className="mt-4 font-semibold text-blue-800">— Principal, Nepal Secondary School</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Courses */}
      {courses.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
              <h2 className="section-title mt-2 text-center">Our Courses</h2>
              <div className="section-divider"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {courses.map(course => (
                <div key={course._id} className="card-hover overflow-hidden">
                  {course.image ? (
                    <img src={`${API}/uploads/${course.image}`} alt={course.title}
                      className="w-full h-44 object-cover rounded-xl mb-4" />
                  ) : (
                    <div className="w-full h-44 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl mb-4 flex items-center justify-center">
                      <FaBookOpen className="text-blue-400 text-4xl" />
                    </div>
                  )}
                  <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{course.level}</span>
                  <h3 className="font-bold text-lg mt-3 mb-2 text-gray-800">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                  {course.fees && (
                    <div className="text-amber-600 font-semibold text-sm">Fee: {course.fees}</div>
                  )}
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/courses" className="btn-primary">View All Courses <FaArrowRight /></Link>
            </div>
          </div>
        </section>
      )}

      {/* Teachers */}
      {teachers.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Faculty</span>
              <h2 className="section-title mt-2 text-center">Meet Our Teachers</h2>
              <div className="section-divider"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {teachers.map(teacher => (
                <div key={teacher._id} className="card-hover text-center group">
                  {teacher.photo ? (
                    <img src={`${API}/uploads/${teacher.photo}`} alt={teacher.name}
                      className="w-24 h-24 rounded-2xl mx-auto mb-4 object-cover shadow-md group-hover:shadow-lg transition-shadow" />
                  ) : (
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                      <FaChalkboardTeacher className="text-blue-400 text-3xl" />
                    </div>
                  )}
                  <h3 className="font-bold text-gray-800 text-sm">{teacher.name}</h3>
                  <p className="text-blue-700 text-xs font-medium mt-0.5">{teacher.position}</p>
                  <p className="text-gray-500 text-xs mt-1">{teacher.qualification}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/teachers" className="btn-primary">Meet All Teachers <FaArrowRight /></Link>
            </div>
          </div>
        </section>
      )}

      {/* Notices & Events */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Notices */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="section-title mb-0">Latest Notices</h2>
                  <div className="section-divider-left mt-2"></div>
                </div>
                <Link to="/notices" className="btn-outline text-sm py-1.5 px-4">View All</Link>
              </div>
              <div className="space-y-4">
                {notices.length === 0 ? (
                  <div className="card text-center text-gray-400 py-8">No notices yet</div>
                ) : notices.map(notice => (
                  <div key={notice._id} className="card p-4 hover:border-blue-200 transition-colors">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className={`badge-${notice.priority.toLowerCase()}`}>{notice.priority}</span>
                          <span className="text-xs text-gray-400">{notice.category}</span>
                        </div>
                        <h4 className="font-semibold text-gray-800 text-sm">{notice.title}</h4>
                        <p className="text-gray-500 text-xs mt-1 line-clamp-2">{notice.content}</p>
                      </div>
                      <div className="text-xs text-gray-400 flex-shrink-0">
                        {new Date(notice.publishDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Events */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="section-title mb-0">Upcoming Events</h2>
                  <div className="section-divider-left mt-2"></div>
                </div>
                <Link to="/events" className="btn-outline text-sm py-1.5 px-4">View All</Link>
              </div>
              <div className="space-y-4">
                {events.length === 0 ? (
                  <div className="card text-center text-gray-400 py-8">No upcoming events</div>
                ) : events.map(event => (
                  <div key={event._id} className="card p-4 hover:border-amber-200 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 bg-blue-800 text-white rounded-xl p-2.5 text-center min-w-[52px]">
                        <div className="text-xl font-bold leading-none">{new Date(event.date).getDate()}</div>
                        <div className="text-xs uppercase mt-0.5 opacity-80">{new Date(event.date).toLocaleString('default',{month:'short'})}</div>
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">{event.category}</span>
                        <h4 className="font-semibold text-gray-800 text-sm mt-1">{event.title}</h4>
                        {event.venue && <p className="text-gray-500 text-xs mt-0.5 flex items-center gap-1"><FaMapMarkerAlt className="text-xs" />{event.venue}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E-Pathshala Banner */}
      <section className="py-14 bg-gradient-to-r from-blue-800 to-blue-950">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <div className="flex items-center gap-3 mb-3">
                <FaLaptop className="text-amber-400 text-3xl" />
                <h3 className="text-2xl font-bold">Access E-Pathshala</h3>
              </div>
              <p className="text-blue-200 max-w-lg">
                Access Nepal Government's official E-Pathshala portal for digital learning resources, textbooks, and educational materials for all grades.
              </p>
            </div>
            <Link to="/epathshala" className="btn-secondary flex-shrink-0 px-8 py-3 text-base">
              Open E-Pathshala <FaExternalLinkAlt className="text-sm" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title text-center">Get in Touch</h2>
            <div className="section-divider"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-blue-700 text-xl" />
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Phone</h3>
              <p className="text-gray-600">{schoolInfo?.phone || '+977-XX-XXXXXX'}</p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-gray-100 hover:border-amber-200 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-amber-700 text-xl" />
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Email</h3>
              <p className="text-gray-600">{schoolInfo?.email || 'info@nss.edu.np'}</p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="text-green-700 text-xl" />
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Address</h3>
              <p className="text-gray-600">{schoolInfo?.address || 'Bishrampur Brindaban 02, Rautahat, Nepal'}</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/contact" className="btn-primary">Contact Us <FaArrowRight /></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
