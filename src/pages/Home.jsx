import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Send, Check, Copy, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Timeline from '../components/Timeline';
import { personalInfo, projectsData, educationData, certificationsData, skillsData } from '../data/portfolioData';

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

export default function Home() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setFormSent(false), 4000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  // Framer Motion reveal configuration
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 }
    }
  };

  return (
    <div className="pt-24">

      {/* ═══════════════════════════════════════════════════════
          1. HERO SECTION
          ═══════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-28 md:pt-20 md:pb-36">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-4xl"
        >
          {/* Availability Badge */}
          <motion.div variants={fadeUp} className="mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-sans font-medium text-accent-gold border border-accent-gold/30 rounded-full bg-accent-gold/5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-pulse" />
              Open to Internships
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 variants={fadeUp} className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-[1.1] tracking-tight text-ink-light dark:text-ink-dark mb-8">
            I build <em className="not-italic text-accent-gold">intelligent</em> backends,{' '}
            local AI tools, &amp;{' '}
            <em className="not-italic text-accent-bronze">data platforms</em>.
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={fadeUp} className="max-w-2xl text-base md:text-lg text-[#5E5E5E] dark:text-neutral-400 leading-relaxed font-sans mb-10">
            Computer Engineering student at CHARUSAT building safe, optimized applications 
            that solve real business bottlenecks. Previously interned at Clozion building production POS systems.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
            <Button
              onClick={() => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                if (window.lenis) window.lenis.scrollTo('#projects');
              }}
              variant="primary"
            >
              <span>View Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => navigate('/about')}
              variant="secondary"
            >
              <span>About Me</span>
            </Button>
          </motion.div>

          {/* Compact Info Row */}
          <motion.div variants={fadeUp} className="mt-16 pt-8 border-t border-border-light dark:border-border-dark">
            <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-[#5E5E5E] dark:text-neutral-400 font-sans">
              {personalInfo.stats.map((stat, i) => (
                <div key={i} className="flex items-baseline gap-2">
                  <span className="text-xl font-serif font-semibold text-ink-light dark:text-ink-dark">{stat.num}</span>
                  <span className="text-xs">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2. SELECTED PROJECTS SECTION
          ═══════════════════════════════════════════════════════ */}
      <section id="projects" className="scroll-mt-24 pb-32">
        {/* Section Header */}
        <div className="max-w-6xl mx-auto px-6 mb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-border-light dark:border-border-dark"
          >
            <div>
              <span className="text-xs font-sans font-medium text-accent-gold tracking-wide">01 — Case Studies</span>
              <h2 className="font-serif text-3xl md:text-4xl text-ink-light dark:text-ink-dark mt-2">
                Selected Work
              </h2>
            </div>
            <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 max-w-sm md:text-right font-sans">
              Production systems and engineering projects. Each with a detailed case study.
            </p>
          </motion.div>
        </div>

        <div className="space-y-28">

          {/* ── PROJECT 1: QuikCart POS ── */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={fadeUp} 
            viewport={{ once: true, margin: '-80px' }}
          >
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Text */}
              <div className="space-y-5 lg:py-8">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-sans font-medium text-[#6366F1] tracking-wide">01 — Internship @ Clozion</span>
                  <span className="px-2 py-0.5 text-[10px] font-sans font-medium border border-[#6366F1]/20 text-[#6366F1] rounded bg-[#6366F1]/5">Production</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-ink-light dark:text-ink-dark">
                  QuikCart POS &amp; Backoffice
                </h3>
                <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 leading-relaxed font-sans">
                  Enterprise Point of Sale and analytical admin portal. Built stock forecasting algorithms, 
                  ASP.NET Core APIs, and optimized SQL Server stored procedures to resolve high-traffic analytics lags.
                </p>
                
                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-4 py-4">
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">&lt;380ms</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">SQL Procedures</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">95%</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">Forecast Accuracy</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">RBAC</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">Access Control</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <Button onClick={() => navigate('/project/quikcart-pos')} variant="primary" className="!bg-[#6366F1] hover:!opacity-85 !border-transparent">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                  <span className="text-xs text-[#5E5E5E] font-sans">Proprietary System</span>
                </div>
              </div>

              {/* Visual: Architecture Overview */}
              <div className="bg-white dark:bg-[#222222] border border-border-light dark:border-border-dark rounded-lg p-6 space-y-5">
                <div className="text-[11px] font-sans font-medium text-[#5E5E5E] uppercase tracking-wide pb-3 border-b border-border-light dark:border-border-dark">
                  System Architecture
                </div>
                <div className="space-y-3 text-sm font-sans">
                  {/* Architecture layers */}
                  <div className="flex items-center gap-3 p-3 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                    <div className="w-8 h-8 rounded bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1] text-xs font-medium">UI</div>
                    <div>
                      <div className="text-xs font-medium text-ink-light dark:text-ink-dark">Angular SPA</div>
                      <div className="text-[11px] text-[#5E5E5E]">POS Terminal + Admin Portal</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                    <div className="w-8 h-8 rounded bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1] text-xs font-medium">API</div>
                    <div>
                      <div className="text-xs font-medium text-ink-light dark:text-ink-dark">ASP.NET Core REST</div>
                      <div className="text-[11px] text-[#5E5E5E]">Role-Based Authorization</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                    <div className="w-8 h-8 rounded bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1] text-xs font-medium">BL</div>
                    <div>
                      <div className="text-xs font-medium text-ink-light dark:text-ink-dark">Service Layer</div>
                      <div className="text-[11px] text-[#5E5E5E]">Forecast Models + Loyalty Tiers</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                    <div className="w-8 h-8 rounded bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1] text-xs font-medium">DB</div>
                    <div>
                      <div className="text-xs font-medium text-ink-light dark:text-ink-dark">SQL Server + RCSI</div>
                      <div className="text-[11px] text-[#5E5E5E]">Stored Procedures + Indexing</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['ASP.NET Core', 'Angular', 'SQL Server', 'C#', 'Azure DevOps'].map(t => (
                    <span key={t} className="px-2 py-1 text-[11px] font-sans bg-[#F8F7F4] dark:bg-[#2a2a2a] text-[#5E5E5E] rounded border border-border-light dark:border-border-dark">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── PROJECT 2: AI Excel Query ── */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={fadeUp} 
            viewport={{ once: true, margin: '-80px' }}
          >
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Visual: Query Pipeline */}
              <div className="bg-white dark:bg-[#222222] border border-border-light dark:border-border-dark rounded-lg p-6 space-y-5 order-2 lg:order-1">
                <div className="text-[11px] font-sans font-medium text-[#5E5E5E] uppercase tracking-wide pb-3 border-b border-border-light dark:border-border-dark">
                  Query Pipeline
                </div>
                <div className="space-y-3">
                  {/* Pipeline steps */}
                  {[
                    { step: '01', label: 'Input', desc: '"Total revenue for North region"', color: '#10B981' },
                    { step: '02', label: 'Context Injection', desc: 'DataFrame columns + types → LLM prompt', color: '#10B981' },
                    { step: '03', label: 'AST Validation', desc: "Scan nodes → Reject unsafe ops → OK ✓", color: '#10B981' },
                    { step: '04', label: 'Sandbox Execution', desc: "df[df['Region']=='North']['Revenue'].sum()", color: '#10B981' },
                    { step: '05', label: 'Result', desc: '$245,600.00 — 320ms latency', color: '#10B981' },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-3 items-start">
                      <div className="w-6 h-6 rounded flex-shrink-0 flex items-center justify-center text-[10px] font-medium" style={{ backgroundColor: `${item.color}10`, color: item.color }}>
                        {item.step}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-ink-light dark:text-ink-dark">{item.label}</div>
                        <div className="text-[11px] text-[#5E5E5E] font-mono truncate">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Python', 'Llama 3', 'Ollama', 'AST Parsing', 'Pandas'].map(t => (
                    <span key={t} className="px-2 py-1 text-[11px] font-sans bg-[#F8F7F4] dark:bg-[#2a2a2a] text-[#5E5E5E] rounded border border-border-light dark:border-border-dark">{t}</span>
                  ))}
                </div>
              </div>

              {/* Text */}
              <div className="space-y-5 lg:py-8 order-1 lg:order-2">
                <span className="text-xs font-sans font-medium text-[#10B981] tracking-wide">02 — AI &amp; Data Engineering</span>
                <h3 className="font-serif text-2xl md:text-3xl text-ink-light dark:text-ink-dark">
                  AI Excel Query System
                </h3>
                <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 leading-relaxed font-sans">
                  An AI analytical agent that parses spreadsheets using natural English commands. 
                  Leverages a local Llama 3 instance with a custom AST validation checker to safely compile 
                  and execute Python/Pandas code in a restricted scope.
                </p>
                
                <div className="grid grid-cols-3 gap-4 py-4">
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">~85%</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">Query Success</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">100%</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">Unsafe Ops Blocked</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">&lt;2ms</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">AST Validation</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <Button onClick={() => navigate('/project/ai-excel-query')} variant="secondary">
                    <span>Read Case Study</span>
                  </Button>
                  <a href={projectsData[0].link} target="_blank" rel="noopener noreferrer" className="text-xs font-sans flex items-center gap-1 text-[#5E5E5E] hover:text-accent-gold transition">
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── PROJECT 3: UniCollab ── */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={fadeUp} 
            viewport={{ once: true, margin: '-80px' }}
          >
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Text */}
              <div className="space-y-5 lg:py-8">
                <span className="text-xs font-sans font-medium text-[#2563EB] tracking-wide">03 — Full-Stack Web App</span>
                <h3 className="font-serif text-2xl md:text-3xl text-ink-light dark:text-ink-dark">
                  UniCollab
                </h3>
                <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 leading-relaxed font-sans">
                  A matchmaking platform for academic departments. Bridges student skill portfolios and 
                  professor research slots through optimized relational matching queries and secure multi-role JWT gateways.
                </p>
                
                <div className="grid grid-cols-3 gap-4 py-4">
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">15+</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">REST APIs</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">&lt;30ms</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">Match Latency</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">200+</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">Profiles Matched</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <Button onClick={() => navigate('/project/unicollab')} variant="secondary">
                    <span>Read Case Study</span>
                  </Button>
                  <a href={projectsData[1].link} target="_blank" rel="noopener noreferrer" className="text-xs font-sans flex items-center gap-1 text-[#5E5E5E] hover:text-accent-gold transition">
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Visual: Database Schema */}
              <div className="bg-white dark:bg-[#222222] border border-border-light dark:border-border-dark rounded-lg p-6 space-y-5">
                <div className="text-[11px] font-sans font-medium text-[#5E5E5E] uppercase tracking-wide pb-3 border-b border-border-light dark:border-border-dark">
                  Database Schema
                </div>
                <div className="space-y-4">
                  {/* Users table */}
                  <div className="p-4 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                    <div className="text-xs font-medium text-ink-light dark:text-ink-dark mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                      users
                    </div>
                    <div className="text-[11px] text-[#5E5E5E] font-mono space-y-0.5">
                      <div><span className="text-accent-gold">id</span> SERIAL PK</div>
                      <div>name VARCHAR(100)</div>
                      <div>email VARCHAR(150) UNIQUE</div>
                      <div>role CHECK ('Student','Faculty')</div>
                      <div>cgpa NUMERIC(4,2)</div>
                    </div>
                  </div>
                  {/* Projects table */}
                  <div className="p-4 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                    <div className="text-xs font-medium text-ink-light dark:text-ink-dark mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                      projects
                    </div>
                    <div className="text-[11px] text-[#5E5E5E] font-mono space-y-0.5">
                      <div><span className="text-accent-gold">id</span> SERIAL PK</div>
                      <div>title VARCHAR(150)</div>
                      <div>creator_id INTEGER <span className="text-[#2563EB]">FK → users.id</span></div>
                      <div>required_skills TEXT[]</div>
                      <div>status ('Open','Closed')</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['React', 'Node.js', 'PostgreSQL', 'JWT Auth', 'Express'].map(t => (
                    <span key={t} className="px-2 py-1 text-[11px] font-sans bg-[#F8F7F4] dark:bg-[#2a2a2a] text-[#5E5E5E] rounded border border-border-light dark:border-border-dark">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── PROJECT 4: SMSHub ── */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={fadeUp} 
            viewport={{ once: true, margin: '-80px' }}
          >
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Visual: Queue Architecture */}
              <div className="bg-white dark:bg-[#222222] border border-border-light dark:border-border-dark rounded-lg p-6 space-y-5 order-2 lg:order-1">
                <div className="text-[11px] font-sans font-medium text-[#5E5E5E] uppercase tracking-wide pb-3 border-b border-border-light dark:border-border-dark">
                  Worker Queue Architecture
                </div>
                <div className="space-y-4">
                  {/* Queue status items */}
                  <div className="p-3 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark flex justify-between items-center">
                    <div>
                      <div className="text-xs font-medium text-ink-light dark:text-ink-dark">Worker Pool A</div>
                      <div className="text-[11px] text-[#5E5E5E] font-sans">Branch A — Twilio API</div>
                    </div>
                    <span className="text-[10px] font-sans font-medium text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded">ACTIVE</span>
                  </div>
                  <div className="p-3 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark flex justify-between items-center">
                    <div>
                      <div className="text-xs font-medium text-ink-light dark:text-ink-dark">Worker Pool B</div>
                      <div className="text-[11px] text-[#5E5E5E] font-sans">Branch B — Twilio API</div>
                    </div>
                    <span className="text-[10px] font-sans font-medium text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded">ACTIVE</span>
                  </div>
                  <div className="p-3 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-xs font-medium text-ink-light dark:text-ink-dark">Campaign Progress</div>
                      <span className="text-[10px] text-[#5E5E5E] font-sans">920 / 1,450 sent</span>
                    </div>
                    <div className="w-full h-1.5 bg-border-light dark:bg-border-dark rounded-full">
                      <div className="h-full bg-[#E11D48] rounded-full" style={{ width: '63%' }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-2 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                      <div className="text-sm font-serif font-semibold text-ink-light dark:text-ink-dark">920</div>
                      <div className="text-[10px] text-[#5E5E5E]">Sent</div>
                    </div>
                    <div className="p-2 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                      <div className="text-sm font-serif font-semibold text-ink-light dark:text-ink-dark">12</div>
                      <div className="text-[10px] text-[#5E5E5E]">Failed</div>
                    </div>
                    <div className="p-2 bg-[#F8F7F4] dark:bg-[#2a2a2a] rounded border border-border-light dark:border-border-dark">
                      <div className="text-sm font-serif font-semibold text-ink-light dark:text-ink-dark">518</div>
                      <div className="text-[10px] text-[#5E5E5E]">Pending</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Node.js', 'MSSQL', 'Twilio API', 'React', 'Express'].map(t => (
                    <span key={t} className="px-2 py-1 text-[11px] font-sans bg-[#F8F7F4] dark:bg-[#2a2a2a] text-[#5E5E5E] rounded border border-border-light dark:border-border-dark">{t}</span>
                  ))}
                </div>
              </div>

              {/* Text */}
              <div className="space-y-5 lg:py-8 order-1 lg:order-2">
                <span className="text-xs font-sans font-medium text-[#E11D48] tracking-wide">04 — Enterprise Systems</span>
                <h3 className="font-serif text-2xl md:text-3xl text-ink-light dark:text-ink-dark">
                  SMSHub
                </h3>
                <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 leading-relaxed font-sans">
                  An asynchronous bulk campaign dispatcher distributing notification tasks across multiple 
                  retail locations. Implements parallelized worker queues with rate-limit scheduling over integrated Twilio endpoints.
                </p>
                
                <div className="grid grid-cols-3 gap-4 py-4">
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">15k+</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">Daily Messages</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">1.8s</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">10k Queue Time</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-serif font-semibold text-ink-light dark:text-ink-dark">5</div>
                    <div className="text-[11px] text-[#5E5E5E] font-sans">Branches</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <Button onClick={() => navigate('/project/smshub')} variant="secondary">
                    <span>Read Case Study</span>
                  </Button>
                  <a href={projectsData[3].link} target="_blank" rel="noopener noreferrer" className="text-xs font-sans flex items-center gap-1 text-[#5E5E5E] hover:text-accent-gold transition">
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3. ENGINEERING PHILOSOPHY
          ═══════════════════════════════════════════════════════ */}
      <section id="philosophy" className="scroll-mt-24 py-24 bg-white dark:bg-[#222222] border-y border-border-light dark:border-border-dark">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true, margin: '-80px' }}
            className="mb-14"
          >
            <span className="text-xs font-sans font-medium text-accent-gold tracking-wide">02 — Mindset</span>
            <h2 className="font-serif text-3xl md:text-4xl text-ink-light dark:text-ink-dark mt-2 mb-3">
              Engineering Philosophy
            </h2>
            <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 font-sans max-w-xl">
              How I think about building software. No buzzwords—just the principles that guide every decision.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={stagger}
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
          >
            {[
              {
                num: '01',
                title: 'Solve Real Problems',
                desc: 'Software should solve business problems, not demonstrate technical skills. Every feature I build must provide measurable value, improve workflows, and make users\' lives easier.'
              },
              {
                num: '02',
                title: 'Build Scalable Systems',
                desc: 'I write maintainable, modular code. Whether building REST APIs, databases, or frontend components, I design architecture that can grow with future requirements without accumulating debt.'
              },
              {
                num: '03',
                title: 'Users Come First',
                desc: 'Good software is intuitive. I create interfaces that are fast, accessible, and easy to use—ensuring technology works for people, not the other way around.'
              },
              {
                num: '04',
                title: 'Never Stop Learning',
                desc: 'Technology evolves quickly, and so do I. I\'m constantly exploring new tools, improving engineering practices, and challenging myself through real-world projects and production systems.'
              }
            ].map((item) => (
              <motion.div
                key={item.num}
                variants={fadeUp}
                className="flex gap-5"
              >
                <span className="text-2xl font-serif text-border-light dark:text-border-dark font-light flex-shrink-0 leading-none pt-1">{item.num}</span>
                <div>
                  <h3 className="text-base font-sans font-semibold text-ink-light dark:text-ink-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          4. EXPERIENCE TIMELINE
          ═══════════════════════════════════════════════════════ */}
      <section id="timeline" className="scroll-mt-24 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true, margin: '-80px' }}
            className="mb-14 pb-6 border-b border-border-light dark:border-border-dark"
          >
            <span className="text-xs font-sans font-medium text-accent-gold tracking-wide">03 — Background</span>
            <h2 className="font-serif text-3xl md:text-4xl text-ink-light dark:text-ink-dark mt-2">
              Experience &amp; Education
            </h2>
          </motion.div>

          <Timeline education={educationData} certifications={certificationsData} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5. CURRENTLY BUILDING & TECH STACK
          ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white dark:bg-[#222222] border-y border-border-light dark:border-border-dark">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Currently Building */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="pb-4 border-b border-border-light dark:border-border-dark">
              <span className="text-xs font-sans font-medium text-accent-gold tracking-wide">Status</span>
              <h3 className="font-serif text-2xl text-ink-light dark:text-ink-dark mt-1">
                Currently Building
              </h3>
            </div>
            
            <div className="p-5 bg-[#F8F7F4] dark:bg-[#2a2a2a] border border-border-light dark:border-border-dark rounded-lg space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span className="text-sm font-sans font-medium text-ink-light dark:text-ink-dark">Distributed DB Indexing Study</span>
              </div>
              
              <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 font-sans leading-relaxed">
                Diving deep into B-Tree structures vs LSM trees to optimize read/write trade-offs in local-first index configurations.
              </p>
              
              <div className="border-t border-border-light dark:border-border-dark pt-3">
                <div className="text-xs text-[#5E5E5E] font-sans font-medium mb-2">Learning Targets</div>
                <ul className="space-y-1 text-sm text-[#5E5E5E] dark:text-neutral-400 font-sans">
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent-gold" />
                    B-Tree index compression algorithms
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent-gold" />
                    Write-Ahead Logging (WAL) implementations
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent-gold" />
                    WebAssembly storage layer hooks
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={stagger}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="pb-4 border-b border-border-light dark:border-border-dark">
              <span className="text-xs font-sans font-medium text-accent-gold tracking-wide">Toolkit</span>
              <h3 className="font-serif text-2xl text-ink-light dark:text-ink-dark mt-1">
                Technology Stack
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillsData.map((skillGroup, idx) => (
                <motion.div key={idx} variants={fadeUp} className="p-5 border border-border-light dark:border-border-dark rounded-lg hover:border-accent-gold/50 transition-colors">
                  <h4 className="text-xs font-sans font-semibold tracking-wide text-accent-gold uppercase mb-3">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {skillGroup.items.map((skill) => (
                      <span key={skill} className="px-2 py-1 text-[11px] font-sans bg-[#F8F7F4] dark:bg-[#2a2a2a] text-[#5E5E5E] dark:text-neutral-400 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6. ABOUT ME TEASER
          ═══════════════════════════════════════════════════════ */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <span className="text-xs font-sans font-medium text-accent-gold tracking-wide">04 — Who is Kavy?</span>
              <h2 className="font-serif text-3xl text-ink-light dark:text-ink-dark mt-2 mb-3">
                Under the hood: How I solve problems
              </h2>
              <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 leading-relaxed font-sans">
                I focus on database queries, validation limits, async queuing, and building secure platforms. 
                I approach software engineering from a first-principles perspective.
              </p>
            </div>
            <Button onClick={() => navigate('/about')} variant="primary">
              <span>Read Full Biography</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7. CONTACT SECTION
          ═══════════════════════════════════════════════════════ */}
      <section id="contact" className="scroll-mt-24 py-24 border-t border-border-light dark:border-border-dark">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true, margin: '-80px' }}
            className="text-center space-y-3 mb-12"
          >
            <span className="text-xs font-sans font-medium text-accent-gold tracking-wide">05 — Let's collaborate</span>
            <h2 className="font-serif text-3xl md:text-4xl text-ink-light dark:text-ink-dark">
              Get in Touch
            </h2>
            <p className="text-sm text-[#5E5E5E] dark:text-neutral-400 font-sans">
              Currently seeking software development or data science internships. I'd love to hear from you.
            </p>
          </motion.div>

          {formSent ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 border border-[#10B981]/30 text-center rounded-lg bg-[#10B981]/5 text-[#10B981] font-sans text-sm"
            >
              ✓ Message sent successfully. I'll get back to you shortly.
            </motion.div>
          ) : (
            <motion.form
              initial="hidden"
              whileInView="visible"
              variants={stagger}
              viewport={{ once: true }}
              onSubmit={handleFormSubmit}
              className="space-y-5"
            >
              <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-xs font-sans font-medium text-[#5E5E5E] uppercase tracking-wide">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleInputChange}
                    className="w-full bg-white dark:bg-[#222222] px-4 py-3 text-sm font-sans border border-border-light dark:border-border-dark rounded-md focus:outline-none focus:border-accent-gold text-ink-light dark:text-ink-dark transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-sans font-medium text-[#5E5E5E] uppercase tracking-wide">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleInputChange}
                    className="w-full bg-white dark:bg-[#222222] px-4 py-3 text-sm font-sans border border-border-light dark:border-border-dark rounded-md focus:outline-none focus:border-accent-gold text-ink-light dark:text-ink-dark transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </motion.div>
              
              <motion.div variants={fadeUp} className="space-y-2">
                <label className="block text-xs font-sans font-medium text-[#5E5E5E] uppercase tracking-wide">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleInputChange}
                  className="w-full bg-white dark:bg-[#222222] px-4 py-3 text-sm font-sans border border-border-light dark:border-border-dark rounded-md focus:outline-none focus:border-accent-gold text-ink-light dark:text-ink-dark leading-relaxed transition-colors"
                  placeholder="What project or role would you like to discuss?"
                />
              </motion.div>

              <motion.div variants={fadeUp} className="flex justify-center pt-2">
                <Button type="submit" variant="primary" className="w-full sm:w-auto">
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </Button>
              </motion.div>
            </motion.form>
          )}
        </div>
      </section>
    </div>
  );
}
