import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, User, FileText, MessageSquare, Send, CircleAlert } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
    setErrorMsg('');
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const recipient = 'nitheeshyuvaraj0@gmail.com';
      const subject = encodeURIComponent(formData.subject);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;
      
      const newWindow = window.open(gmailUrl, '_blank');
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        setErrorMsg('Unable to open Gmail. Please email me directly at nitheeshyuvaraj0@gmail.com.');
      } else {
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    }
  };

  return (
    <section id="contact" className="py-24 relative px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's <span className="text-primary">Connect</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-6"></div>
          <p className="text-textMuted max-w-2xl mx-auto">
            Have a project idea, collaboration opportunity, or simply want to connect? Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <a href="mailto:nitheeshyuvaraj0@gmail.com" className="glass-card p-6 flex items-center gap-4 group hover:bg-surfaceLight/80 hover:border-primary/30 transition-all duration-300">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Mail size={24} />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-textDark mb-1">Email</p>
                <p className="text-textMain truncate">nitheeshyuvaraj0@gmail.com</p>
              </div>
            </a>
            
            <a href="https://www.linkedin.com/in/nitheesh-msc/" target="_blank" rel="noopener noreferrer" className="glass-card p-6 flex items-center gap-4 group hover:bg-surfaceLight/80 hover:border-primary/30 transition-all duration-300">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-textDark mb-1">LinkedIn</p>
                <p className="text-textMain">nitheesh-msc</p>
              </div>
            </a>

            <a href="https://github.com/nitheeshy24msc-sys" target="_blank" rel="noopener noreferrer" className="glass-card p-6 flex items-center gap-4 group hover:bg-surfaceLight/80 hover:border-primary/30 transition-all duration-300">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-textDark mb-1">GitHub</p>
                <p className="text-textMain">nitheeshy24msc-sys</p>
              </div>
            </a>

            <div className="glass-card p-6 flex items-center gap-4 group hover:bg-surfaceLight/80 hover:border-primary/30 transition-all duration-300">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-textDark mb-1">Location</p>
                <p className="text-textMain">Erode, Tamil Nadu, India</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <motion.form 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleSubmit} 
              className="glass-card p-8 space-y-6"
            >
              {errorMsg && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm">
                  <CircleAlert size={20} className="shrink-0" />
                  <p dangerouslySetInnerHTML={{ __html: errorMsg.replace('nitheeshyuvaraj0@gmail.com', '<a href="mailto:nitheeshyuvaraj0@gmail.com" class="underline hover:text-red-300">nitheeshyuvaraj0@gmail.com</a>') }} />
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-textMuted flex items-center gap-2">
                    <User size={16} /> Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-surface border ${errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-primary'} rounded-xl px-4 py-3 text-textMain focus:outline-none focus:ring-1 ${errors.name ? 'focus:ring-red-500' : 'focus:ring-primary'} transition-all`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-textMuted flex items-center gap-2">
                    <Mail size={16} /> Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-surface border ${errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-primary'} rounded-xl px-4 py-3 text-textMain focus:outline-none focus:ring-1 ${errors.email ? 'focus:ring-red-500' : 'focus:ring-primary'} transition-all`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-textMuted flex items-center gap-2">
                  <FileText size={16} /> Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full bg-surface border ${errors.subject ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-primary'} rounded-xl px-4 py-3 text-textMain focus:outline-none focus:ring-1 ${errors.subject ? 'focus:ring-red-500' : 'focus:ring-primary'} transition-all`}
                  placeholder="Project Collaboration"
                />
                {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-textMuted flex items-center gap-2">
                  <MessageSquare size={16} /> Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className={`w-full bg-surface border ${errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-primary'} rounded-xl px-4 py-3 text-textMain focus:outline-none focus:ring-1 ${errors.message ? 'focus:ring-red-500' : 'focus:ring-primary'} transition-all resize-none`}
                  placeholder="Hello, I'd like to talk about..."
                ></textarea>
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full group flex justify-center items-center gap-2 bg-primary hover:bg-blue-600 text-white px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
