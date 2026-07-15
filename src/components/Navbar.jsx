import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Search, FileText } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion, useScroll, useSpring } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ onOpenPalette }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  
  const [prevScrollY, setPrevScrollY] = useState(0);
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001
  });

  const navLinks = [
    { label: 'Work', href: '/#projects', id: 'projects' },
    { label: 'Philosophy', href: '/#philosophy', id: 'philosophy' },
    { label: 'Timeline', href: '/#timeline', id: 'timeline' },
    { label: 'About', href: '/about', id: 'about' },
    { label: 'Contact', href: '/#contact', id: 'contact' },
  ];

  // Scroll Aware Navbar (Hide on scroll down, show on scroll up)
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > prevScrollY && currentScroll > 80) {
        setVisible(false); // scrolling down
      } else {
        setVisible(true); // scrolling up
      }
      setPrevScrollY(currentScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollY]);

  // Section observer to detect active section on home page
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sections = navLinks
      .filter(link => link.href.startsWith('/#'))
      .map(link => document.getElementById(link.id));

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, [location.pathname]);

  // Scroll locking for mobile menu
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const handleLinkClick = (e, href) => {
    setMobileMenuOpen(false);
    if (href.startsWith('/#')) {
      const id = href.split('#')[1];
      if (location.pathname === '/') {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          // Update URL hash
          window.history.pushState(null, '', `#${id}`);
        }
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-paper-light/85 dark:bg-paper-dark/85 backdrop-blur-md thin-border-b transition-transform duration-300
          ${visible ? 'translate-y-0' : '-translate-y-full'}`}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-gold dark:bg-accent-gold origin-left"
          style={{ scaleX }}
        />

        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-1.5 focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="font-serif text-lg font-bold tracking-tight text-ink-light dark:text-ink-dark">
              Kavy<span className="font-serif italic text-accent-bronze dark:text-accent-gold font-medium ml-0.5">Amrutiya</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isSectionActive = activeSection === link.id || (location.pathname === link.href && !link.href.includes('#'));
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-[13px] font-sans font-medium transition-colors hover:text-accent-bronze dark:hover:text-accent-gold relative py-1
                    ${isSectionActive ? 'text-accent-bronze dark:text-accent-gold font-semibold' : 'text-neutral-500 dark:text-neutral-400'}`}
                >
                  {link.label}
                  {isSectionActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-bronze dark:bg-accent-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Bar */}
          <div className="flex items-center gap-2">
            {/* Search / Command Palette Toggle */}
            <button
              onClick={onOpenPalette}
              className="p-2 text-neutral-500 hover:text-ink-light dark:text-neutral-400 dark:hover:text-ink-dark rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 transition focus:outline-none"
              aria-label="Open Command Palette (Cmd+K)"
              data-cursor="SEARCH"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-neutral-500 hover:text-ink-light dark:text-neutral-400 dark:hover:text-ink-dark rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 transition focus:outline-none"
              aria-label="Toggle Theme Mode"
              data-cursor="THEME"
            >
              {theme === 'light' ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
            </button>

            {/* Resume Call-to-action */}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-neutral-300 dark:border-neutral-700 hover:border-accent-bronze dark:hover:border-accent-gold hover:text-accent-bronze dark:hover:text-accent-gold rounded transition"
              data-cursor="RESUME"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden text-neutral-500 hover:text-ink-light dark:text-neutral-400 dark:hover:text-ink-dark rounded-md focus:outline-none"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-30 bg-paper-light dark:bg-paper-dark md:hidden transition-transform duration-500 ease-in-out pt-20 px-6
          ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col gap-6 mt-8">
          <div className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase thin-border-b pb-2">
            Navigation
          </div>
          {navLinks.map((link, idx) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-2xl font-serif font-semibold text-ink-light dark:text-ink-dark hover:text-accent-bronze dark:hover:text-accent-gold flex items-center justify-between group"
            >
              <span>{link.label}</span>
              <span className="text-xs font-mono text-neutral-400">0{idx + 1}.</span>
            </Link>
          ))}
          
          <div className="mt-8 pt-8 thin-border-t flex flex-col gap-4">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 border border-neutral-300 dark:border-neutral-700 rounded text-sm font-mono text-ink-light dark:text-ink-dark"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume PDF</span>
            </a>
            
            <div className="text-center text-[10px] font-mono text-neutral-400 mt-4">
              Press <kbd className="border border-neutral-300 dark:border-neutral-700 px-1 rounded">Cmd+K</kbd> to open search
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
