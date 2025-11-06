'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com' },
    { name: 'LinkedIn', href: 'https://linkedin.com' },
    { name: 'Twitter', href: 'https://twitter.com' },
    { name: 'Dribbble', href: 'https://dribbble.com' },
  ];

  return (
    <footer className="border-t border-gray-800 py-16 px-6 md:px-12" style={{ backgroundColor: '#0f0f0f' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-lg font-light tracking-tight text-white mb-4">
              Let's create something together
            </h3>
            <a
              href="mailto:realfaddzillaa@gmail.com"
              className="text-2xl md:text-3xl font-light text-gray-400 hover:text-white transition-colors"
            >
              realfaddzillaa@gmail.com
            </a>
            <p className="text-gray-500 mt-4">
              <a href="tel:+923359861258" className="hover:text-gray-300 transition-colors">
                +92 335 9861258
              </a>
            </p>
            <p className="text-gray-500 mt-2">Islamabad, Pakistan</p>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col md:items-end"
          >
            <div className="space-y-3 mb-8">
              {socialLinks.map((link) => (
                <div key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-sm text-white">
            &copy; {currentYear} Muhammad Afrasyab. All rights reserved.
          </p>
          
          {/* Animated Logo GIF */}
          <div className="flex items-center gap-6">
            <div className="flex gap-6 text-sm text-white">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms
              </Link>
            </div>
            <img
              src="/logo-animated.gif"
              alt="Logo"
              className="h-12 md:h-16 w-auto"
            />
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
