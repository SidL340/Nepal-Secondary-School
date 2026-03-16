import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { schoolService } from '../services/schoolService';
import { toast } from 'react-toastify';
import {
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane,
  FaClock, FaFacebook, FaYoutube
} from 'react-icons/fa';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await schoolService.submitContact(form);
      toast.success('Message sent successfully! We will get back to you soon.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-grow">
      <div className="page-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">Reach out to us for any queries. We're here to help.</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white">Home</Link><span>/</span><span className="text-white">Contact</span>
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
              <h2 className="section-title mt-2">Contact Information</h2>
              <div className="section-divider-left"></div>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We welcome your questions, suggestions, and feedback. Feel free to reach us through any of the channels below.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-2xl">
                  <div className="w-10 h-10 bg-blue-800 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Address</h4>
                    <p className="text-gray-600 text-sm">Bishrampur Brindaban-02<br />Rautahat, Bagmati Province, Nepal</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-2xl">
                  <div className="w-10 h-10 bg-green-700 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaPhone />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Phone</h4>
                    <a href="tel:+977" className="text-gray-600 text-sm hover:text-green-700">+977-XX-XXXXXX</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-amber-50 rounded-2xl">
                  <div className="w-10 h-10 bg-amber-600 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Email</h4>
                    <a href="mailto:info@nss.edu.np" className="text-gray-600 text-sm hover:text-amber-700">info@nss.edu.np</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-2xl">
                  <div className="w-10 h-10 bg-purple-700 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaClock />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Office Hours</h4>
                    <p className="text-gray-600 text-sm">Sunday – Friday: 10:00 AM – 5:00 PM</p>
                    <p className="text-red-500 text-xs mt-0.5">Saturday & Public Holidays: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors">
                  <FaFacebook /> Facebook
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-red-700 transition-colors">
                  <FaYoutube /> YouTube
                </a>
              </div>

              {/* Google Maps embed for Rautahat area */}
              <div className="mt-8 rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  title="Nepal Secondary School Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56516.78867966!2d85.17799835!3d26.9756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ec4f5c5e000001%3A0x5c7d5461c6a1de00!2sRautahat%2C%20Nepal!5e0!3m2!1sen!2snp!4v1699900000000!5m2!1sen!2snp"
                  width="100%" height="220" allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="card shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                      <input name="name" type="text" required value={form.name} onChange={handleChange}
                        placeholder="Your name" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone</label>
                      <input name="phone" type="text" value={form.phone} onChange={handleChange}
                        placeholder="+977-XXXXXXXXX" className="input-field" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                    <input name="email" type="email" required value={form.email} onChange={handleChange}
                      placeholder="your@email.com" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject *</label>
                    <input name="subject" type="text" required value={form.subject} onChange={handleChange}
                      placeholder="Message subject" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                    <textarea name="message" required rows={5} value={form.message} onChange={handleChange}
                      placeholder="Write your message here..." className="textarea-field" />
                  </div>
                  <button type="submit" disabled={loading} className="w-full btn-primary py-3">
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="spinner-sm"></span> Sending...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <FaPaperPlane /> Send Message
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
