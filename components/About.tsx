'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative min-h-screen" style={{ backgroundColor: '#1f1f1f' }}>
      <div className="w-full relative">
        {/* Gradient Overlay for Header */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#1f1f1f] via-[#1f1f1f]/80 to-transparent z-10 pointer-events-none" />
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="absolute top-0 left-0 right-0 z-20 px-6 md:px-12 pt-24"
        >
          <p className="text-xs text-gray-400 tracking-[0.2em] uppercase mb-3">About</p>
          <h2 className="text-5xl md:text-7xl font-light tracking-tight text-white">
            Creating meaningful<br />digital experiences
          </h2>
        </motion.div>

        {/* Content */}
        <div className="pt-80 px-6 md:px-12 pb-32">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-white text-lg leading-relaxed"
            >
              <p>
                I'm Muhammad Afrasyab, an AI Filmmaker and Graphic Designer based in Islamabad, Pakistan. 
                I specialize in creating compelling visual narratives using cutting-edge AI technology 
                and creative design principles.
              </p>

              <p>
                My work combines the power of artificial intelligence with artistic vision to produce 
                stunning films, graphics, and visual content. I'm passionate about pushing the boundaries 
                of what's possible in digital storytelling and visual communication.
              </p>

              <p>
                Whether it's crafting cinematic experiences, designing eye-catching graphics, or exploring 
                new AI-powered creative tools, I'm dedicated to delivering work that captivates and inspires.
              </p>

              <div className="pt-8">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 text-white hover:text-gray-300 transition-colors group"
                >
                  <span className="text-sm tracking-wide uppercase font-medium">Get in Touch</span>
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
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
