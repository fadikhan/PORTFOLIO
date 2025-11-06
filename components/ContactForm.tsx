'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { submitContact } from '@/lib/supabase';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus('submitting');

    try {
      // Save to Supabase
      await submitContact(formData);
      
      // Send email via API
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="relative min-h-screen" style={{ backgroundColor: '#171717' }}>
      <div className="w-full relative">
        {/* Gradient Overlay for Header */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#171717] via-[#171717]/80 to-transparent z-10 pointer-events-none" />
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="absolute top-0 left-0 right-0 z-20 px-6 md:px-12 pt-24"
        >
          <p className="text-xs text-gray-400 tracking-[0.2em] uppercase mb-3">Get in Touch</p>
          <h2 className="text-5xl md:text-7xl font-light tracking-tight text-white">
            Let's work together
          </h2>
        </motion.div>

        {/* Content */}
        <div className="pt-80 px-6 md:px-12 pb-32">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-white text-lg leading-relaxed mb-8">
                Have a project in mind? I'd love to hear about it. Send me a message and 
                I'll get back to you as soon as possible.
              </p>
              <div className="space-y-4 text-white">
                <p>
                  <span className="text-gray-400 font-medium">Email:</span>{' '}
                  <a href="mailto:realfaddzillaa@gmail.com" className="hover:text-gray-300 transition-colors">
                    realfaddzillaa@gmail.com
                  </a>
                </p>
                <p>
                  <span className="text-gray-400 font-medium">Location:</span> Islamabad, Pakistan
                </p>
              </div>
            </motion.div>

            {/* Right column - Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-0 py-3 bg-transparent border-b ${
                      errors.name ? 'border-red-500' : 'border-gray-700'
                    } focus:outline-none focus:border-white transition-colors text-white`}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-2 text-sm text-red-500" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-0 py-3 bg-transparent border-b ${
                      errors.email ? 'border-red-500' : 'border-gray-700'
                    } focus:outline-none focus:border-white transition-colors text-white`}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-2 text-sm text-red-500" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`w-full px-0 py-3 bg-transparent border-b ${
                      errors.message ? 'border-red-500' : 'border-gray-700'
                    } focus:outline-none focus:border-white transition-colors resize-none text-white`}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-2 text-sm text-red-500" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-3 text-white hover:text-gray-300 disabled:text-gray-600 transition-colors group"
                >
                  <span className="text-sm tracking-wider uppercase font-semibold">
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                  <svg
                    className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </form>

              <AnimatePresence>
                {(status === 'success' || status === 'error') && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`mt-6 p-4 rounded ${
                      status === 'success'
                        ? 'bg-green-900/30 text-green-300 border border-green-700'
                        : 'bg-red-900/30 text-red-300 border border-red-700'
                    }`}
                    role="alert"
                    aria-live="polite"
                  >
                    {status === 'success'
                      ? 'Thank you! Your message has been sent.'
                      : 'Something went wrong. Please try again.'}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
