import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  User,
  FileText,
  MessageSquare,
  Send,
  CircleAlert,
  Copy,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const QUICK_TEMPLATES = [
  {
    label: 'Project Collaboration',
    subject: 'Project Collaboration Idea',
    message: 'Hi Nitheesh, I saw your portfolio and would love to collaborate on a software project.',
  },
  {
    label: 'Internship / Opportunity',
    subject: 'Student Developer Opportunity',
    message: 'Hi Nitheesh, we have an exciting internship/project opportunity and would like to connect.',
  },
  {
    label: 'Hackathon Team-up',
    subject: 'Hackathon Team Invitation',
    message: 'Hi Nitheesh, would you be interested in teaming up for an upcoming hackathon?',
  },
  {
    label: 'Say Hello',
    subject: 'Connecting from your portfolio',
    message: 'Hi Nitheesh, just wanted to reach out and connect!',
  },
];

export default function Contact() {
  const { copyToClipboard, addToast } = usePortfolio();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState('');

  const emailAddress = 'nitheeshyuvaraj0@gmail.com';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
    setErrorMsg('');
  };

  const applyTemplate = (tpl) => {
    setFormData((prev) => ({
      ...prev,
      subject: tpl.subject,
      message: tpl.message,
    }));
    setErrors((prev) => ({ ...prev, subject: '', message: '' }));
    addToast(`Applied "${tpl.label}" template`, 'info');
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
      const subject = encodeURIComponent(formData.subject);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`
      );
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${subject}&body=${body}`;

      const newWindow = window.open(gmailUrl, '_blank');
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        setErrorMsg(`Unable to open Gmail. Please email me directly at ${emailAddress}.`);
      } else {
        addToast('Opened Gmail compose window!', 'success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    }
  };

  const handleMailto = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    addToast('Opening default mail client...', 'info');
  };

  return (
    <section id="contact" className="py-24 relative px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-6" />
          <p className="text-textMuted max-w-2xl mx-auto">
            Have a project idea, collaboration opportunity, or simply want to connect? Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="glass-card p-6 flex items-center gap-4 group hover:bg-surfaceLight/80 hover:border-primary/30 transition-all duration-300">
              <a
                href={`mailto:${emailAddress}`}
                className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-[#ffffff] transition-all duration-300 shrink-0"
                aria-label="Send email"
              >
                <Mail size={24} />
              </a>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-textDark mb-1">Email</p>
                <a href={`mailto:${emailAddress}`} className="text-textMain hover:text-primary transition-colors truncate block">
                  {emailAddress}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(emailAddress, 'Email copied to clipboard!')}
                className="p-2 rounded-lg bg-surfaceLight border border-textMain/10 text-textMuted hover:text-primary hover:border-primary/30 transition-colors shrink-0"
                title="Copy email address"
                aria-label="Copy email address"
              >
                <Copy size={16} />
              </button>
            </div>

            <a
              href="https://www.linkedin.com/in/nitheesh-msc/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 flex items-center gap-4 group hover:bg-surfaceLight/80 hover:border-primary/30 transition-all duration-300"
            >
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-[#ffffff] transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-textDark mb-1">LinkedIn</p>
                <p className="text-textMain">nitheesh-msc</p>
              </div>
              <ExternalLink size={16} className="text-textDark group-hover:text-primary transition-colors" />
            </a>

            <a
              href="https://github.com/nitheeshy24msc-sys"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 flex items-center gap-4 group hover:bg-surfaceLight/80 hover:border-primary/30 transition-all duration-300"
            >
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-[#ffffff] transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-textDark mb-1">GitHub</p>
                <p className="text-textMain">nitheeshy24msc-sys</p>
              </div>
              <ExternalLink size={16} className="text-textDark group-hover:text-primary transition-colors" />
            </a>

            <div className="glass-card p-6 flex items-center gap-4 group hover:bg-surfaceLight/80 hover:border-primary/30 transition-all duration-300">
              <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-[#ffffff] transition-all duration-300">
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
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="glass-card p-8 space-y-6"
            >
              {/* Quick Template Pills */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-textDark mb-2.5">
                  <Sparkles size={13} className="text-primary" /> Quick Message Templates
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.label}
                      type="button"
                      onClick={() => applyTemplate(tpl)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-surfaceLight/70 border border-textMain/10 text-textMuted hover:text-primary hover:border-primary/30 transition-colors"
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm">
                  <CircleAlert size={20} className="shrink-0" />
                  <p>
                    Unable to open Gmail. Please email me directly at{' '}
                    <a href={`mailto:${emailAddress}`} className="underline hover:text-red-300">
                      {emailAddress}
                    </a>
                    .
                  </p>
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
                    className={`w-full bg-surface border ${
                      errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-textMain/10 focus:border-primary'
                    } rounded-xl px-4 py-3 text-textMain focus:outline-none focus:ring-1 ${
                      errors.name ? 'focus:ring-red-500' : 'focus:ring-primary'
                    } transition-all`}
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
                    className={`w-full bg-surface border ${
                      errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-textMain/10 focus:border-primary'
                    } rounded-xl px-4 py-3 text-textMain focus:outline-none focus:ring-1 ${
                      errors.email ? 'focus:ring-red-500' : 'focus:ring-primary'
                    } transition-all`}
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
                  className={`w-full bg-surface border ${
                    errors.subject ? 'border-red-500/50 focus:border-red-500' : 'border-textMain/10 focus:border-primary'
                  } rounded-xl px-4 py-3 text-textMain focus:outline-none focus:ring-1 ${
                    errors.subject ? 'focus:ring-red-500' : 'focus:ring-primary'
                  } transition-all`}
                  placeholder="Project Collaboration"
                />
                {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="message" className="text-sm font-medium text-textMuted flex items-center gap-2">
                    <MessageSquare size={16} /> Message
                  </label>
                  <span className="text-[11px] text-textDark">{formData.message.length} chars</span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className={`w-full bg-surface border ${
                    errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-textMain/10 focus:border-primary'
                  } rounded-xl px-4 py-3 text-textMain focus:outline-none focus:ring-1 ${
                    errors.message ? 'focus:ring-red-500' : 'focus:ring-primary'
                  } transition-all resize-none`}
                  placeholder="Hello, I'd like to talk about..."
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <button
                  type="submit"
                  className="sm:col-span-2 group flex justify-center items-center gap-2 bg-primary hover:opacity-90 text-[#ffffff] px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  Send via Gmail
                  <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={handleMailto}
                  className="flex justify-center items-center gap-2 bg-surfaceLight hover:bg-surface border border-textMain/10 text-textMain px-4 py-3.5 rounded-xl font-medium text-sm transition-all"
                >
                  <Mail size={16} className="text-primary" /> Mail App
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
