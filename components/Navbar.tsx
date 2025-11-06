'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  
  // Check if we're on the info page
  const isInfoPage = pathname === '/info';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // On mobile, always show navbar. On desktop, hide when scrolled down
      const isMobile = window.innerWidth < 768;
      
      if (isMobile) {
        setIsVisible(true);
      } else {
        // Show navbar only at the top, hide when scrolled down on desktop
        if (currentScrollY < 100) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      }
      
      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    handleScroll(); // Call once on mount
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [lastScrollY]);

  const navLinks = [
    { href: '/#about', label: 'About' },
    { href: '/#projects', label: 'Work' },
    { href: '/projects', label: 'Projects' },
    { href: '/info', label: 'Info' },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 1 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        !isVisible ? 'pointer-events-none' : ''
      } ${isScrolled
        ? 'bg-white/90 backdrop-blur-md border-b border-gray-200'
        : ''
        }`}
    >
      <div className="px-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          {/* Logo */}
          <Link
            href="/"
            className="relative h-16 w-40 sm:h-20 sm:w-56 md:h-32 md:w-[30rem] transition-opacity hover:opacity-70 flex-shrink-0"
          >
            <Image
              src="/logo.png"
              alt="Faddzilla"
              fill
              className={`object-contain object-left transition-all duration-500 ${
                isInfoPage ? '' : isScrolled ? '' : 'brightness-0 invert'
              }`}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors tracking-wider font-bold uppercase ${
                  isInfoPage
                    ? 'text-gray-900 hover:text-orange-500'
                    : isScrolled
                    ? 'text-gray-600 hover:text-orange-500'
                    : 'text-white/80 hover:text-orange-500'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${
              isInfoPage ? 'text-gray-900' : isScrolled ? 'text-gray-900' : 'text-white'
            }`}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className={`w-full h-px block ${
                  isInfoPage ? 'bg-gray-900' : isScrolled ? 'bg-gray-900' : 'bg-white'
                }`}
              />
              <motion.span
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className={`w-full h-px block ${
                  isInfoPage ? 'bg-gray-900' : isScrolled ? 'bg-gray-900' : 'bg-white'
                }`}
              />
              <motion.span
                animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className={`w-full h-px block ${
                  isInfoPage ? 'bg-gray-900' : isScrolled ? 'bg-gray-900' : 'bg-white'
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm md:hidden"
              style={{ top: '80px' }}
            />

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 md:hidden"
            >
              <nav className="flex flex-col px-6 py-8 space-y-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg text-gray-600 hover:text-gray-900 transition-colors font-bold tracking-wider uppercase"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
