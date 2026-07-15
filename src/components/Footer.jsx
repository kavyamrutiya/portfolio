import React, { useState, useEffect } from 'react';
import { Mail, Copy, Check, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Github = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const [time, setTime] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setTime(new Date().toLocaleTimeString('en-US', options));
    };
    
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.lenis) {
      window.lenis.scrollTo(0);
    }
  };

  return (
    <footer className="w-full bg-paper-light dark:bg-paper-dark border-t border-border-light dark:border-border-dark py-14 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          {/* Column 1: Logo & Brief */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <span className="font-serif text-lg font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                Kavy<span className="font-serif italic text-accent-gold font-normal ml-0.5">Amrutiya</span>
              </span>
              <p className="mt-3 text-sm text-[#5E5E5E] dark:text-neutral-400 font-sans max-w-xs leading-relaxed">
                Systems Engineer focused on robust dashboards, data analysis frameworks, and safe local LLM architectures.
              </p>
            </div>
            <div className="mt-6 text-xs text-[#5E5E5E] font-sans">
              © {new Date().getFullYear()} Kavy Amrutiya
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3">
            <div className="text-xs font-sans font-medium text-[#5E5E5E] uppercase tracking-wide mb-4">
              Directory
            </div>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <a href="/#projects" className="text-[#5E5E5E] hover:text-accent-gold transition">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="/#philosophy" className="text-[#5E5E5E] hover:text-accent-gold transition">
                  Engineering Philosophy
                </a>
              </li>
              <li>
                <a href="/about" className="text-[#5E5E5E] hover:text-accent-gold transition">
                  About
                </a>
              </li>
              <li>
                <a href="/#timeline" className="text-[#5E5E5E] hover:text-accent-gold transition">
                  Timeline
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-3">
            <div className="text-xs font-sans font-medium text-[#5E5E5E] uppercase tracking-wide mb-4">
              Get in Touch
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-between w-full max-w-xs px-3 py-2 text-sm font-sans border border-border-light dark:border-border-dark hover:border-accent-gold rounded-md transition text-left group"
              >
                <span className="truncate mr-2 text-[#5E5E5E]">{personalInfo.email}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#5E5E5E] group-hover:text-accent-gold flex-shrink-0" />
                )}
              </button>

              <div className="flex items-center gap-4 mt-1">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5E5E5E] hover:text-ink-light dark:hover:text-ink-dark transition"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5E5E5E] hover:text-ink-light dark:hover:text-ink-dark transition"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-[18px] h-[18px]" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Timezone + Back to Top */}
          <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end">
            <div className="text-left md:text-right">
              <div className="text-xs font-sans font-medium text-[#5E5E5E] uppercase tracking-wide mb-1">
                Local Time
              </div>
              <div className="text-sm font-mono font-semibold text-ink-light dark:text-ink-dark">
                {time ? `${time} IST` : '...'}
              </div>
              <div className="text-[11px] text-[#5E5E5E] font-sans mt-0.5">
                Gujarat, IN (UTC+5:30)
              </div>
            </div>
            
            <button
              onClick={handleScrollToTop}
              className="mt-6 md:mt-0 p-2 border border-border-light dark:border-border-dark hover:border-accent-gold hover:text-accent-gold rounded-md transition focus:outline-none text-[#5E5E5E]"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-border-light dark:border-border-dark flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-[#5E5E5E] gap-4">
          <div>
            Built with React, Vite, Tailwind CSS &amp; Framer Motion.
          </div>
          <div>
            Designed &amp; developed by Kavy Amrutiya
          </div>
        </div>
      </div>
    </footer>
  );
}
