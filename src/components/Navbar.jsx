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
  const [scrolled, setScrolled] = useState(false);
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
      setScrolled(currentScroll > 10);
      if (currentScroll > prevScrollY && currentScroll > 80) {
        setVisible(false);
      } else {
        setVisible(true);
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
          window.history.pushState(null, '', `#${id}`);
        }
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300
          ${visible ? 'translate-y-0' : '-translate-y-full'}
          ${scrolled
            ? 'bg-paper-light/90 dark:bg-paper-dark/90 backdrop-blur-lg border-b border-border-light dark:border-border-dark'
            : 'bg-transparent'
          }`}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-gold origin-left"
          style={{ scaleX }}
        />

        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-1.5 focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="font-serif text-lg font-semibold tracking-tight text-ink-light dark:text-ink-dark">
              Kavy<span className="font-serif italic text-accent-gold font-normal ml-0.5">Amrutiya</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isSectionActive = activeSection === link.id || (location.pathname === link.href && !link.href.includes('#'));
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-[13px] font-sans font-medium transition-colors relative py-1
                    ${isSectionActive ? 'text-accent-gold' : 'text-[#5E5E5E] dark:text-neutral-400 hover:text-ink-light dark:hover:text-ink-dark'}`}
                >
                  {link.label}
                  {isSectionActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Bar */}
          <div className="flex items-center gap-1.5">
            {/* Search / Command Palette Toggle */}
            <button
              onClick={onOpenPalette}
              className="p-2 text-[#5E5E5E] hover:text-ink-light dark:text-neutral-400 dark:hover:text-ink-dark rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition focus:outline-none"
              aria-label="Open Command Palette (Cmd+K)"
            >
              <Search className="w-[17px] h-[17px]" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-[#5E5E5E] hover:text-ink-light dark:text-neutral-400 dark:hover:text-ink-dark rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition focus:outline-none"
              aria-label="Toggle Theme Mode"
            >
              {theme === 'light' ? <Moon className="w-[17px] h-[17px]" /> : <Sun className="w-[17px] h-[17px]" />}
            </button>

            {/* Resume Call-to-action */}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 ml-2 px-3 py-1.5 text-xs font-sans font-medium border border-border-light dark:border-border-dark hover:border-accent-gold hover:text-accent-gold rounded-md transition"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden text-[#5E5E5E] hover:text-ink-light dark:text-neutral-400 dark:hover:text-ink-dark rounded-md focus:outline-none"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-30 bg-paper-light dark:bg-paper-dark md:hidden transition-transform duration-400 ease-in-out pt-20 px-6
          ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col gap-5 mt-8">
          <div className="text-xs font-sans font-medium tracking-wide text-[#5E5E5E] uppercase border-b border-border-light dark:border-border-dark pb-3">
            Navigation
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-xl font-serif font-medium text-ink-light dark:text-ink-dark hover:text-accent-gold flex items-center justify-between transition-colors"
            >
              <span>{link.label}</span>
            </Link>
          ))}
          
          <div className="mt-8 pt-8 border-t border-border-light dark:border-border-dark flex flex-col gap-4">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 border border-border-light dark:border-border-dark rounded-md text-sm font-sans font-medium text-ink-light dark:text-ink-dark hover:border-accent-gold transition"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
            
            <div className="text-center text-xs font-sans text-[#5E5E5E] mt-4">
              Press <kbd className="border border-border-light dark:border-border-dark px-1.5 py-0.5 rounded text-[11px]">⌘K</kbd> to open search
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
