import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Terminal, Database, Sparkles, TrendingUp, Send, Check, Mail, Copy, ArrowUpRight, Target, Layers, Users, BookOpen } from 'lucide-react';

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
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Timeline from '../components/Timeline';
import { personalInfo, projectsData, educationData, certificationsData, skillsData } from '../data/portfolioData';

export default function Home() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const [quikcartTab, setQuikcartTab] = useState('admin');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Simulate contact dispatch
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
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <div className="pt-24 space-y-32">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[70vh] items-center">
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 text-[10px] font-mono border border-accent-gold/40 text-accent-bronze dark:text-accent-gold rounded-full bg-accent-gold/5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-bronze dark:bg-accent-gold animate-pulse" />
            <span>Open to Internships</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-ink-light dark:text-ink-dark leading-[1.08] tracking-tight">
            I build <span className="font-serif italic font-normal text-accent-bronze dark:text-accent-gold">intelligent</span> backends, local AI tools, & <span className="font-serif italic font-normal text-accent-bronze dark:text-accent-gold">data platforms</span>.
          </h1>
          
          <p className="max-w-2xl text-base md:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
            {personalInfo.subTitle}. Currently a Computer Engineering student creating safe, optimized applications that solve business bottlenecks.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button
              onClick={() => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                if (window.lenis) window.lenis.scrollTo('#projects');
              }}
              variant="primary"
              data-cursor="GO"
            >
              <span>View Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => navigate('/about')}
              variant="secondary"
              data-cursor="ABOUT"
            >
              <span>Read Philosophy</span>
            </Button>
          </div>
        </div>

        {/* Hero Sidebar Info */}
        <div className="lg:col-span-4 lg:pl-8 flex flex-col justify-end h-full py-8 border-t lg:border-t-0 lg:border-l border-neutral-200 dark:border-neutral-800 space-y-8">
          <div>
            <div className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase mb-2">Metrics Snapshot</div>
            <div className="grid grid-cols-2 gap-4">
              {personalInfo.stats.map((stat, i) => (
                <div key={i} className="p-3 bg-neutral-50 dark:bg-neutral-900/50 rounded thin-border">
                  <div className="text-xl font-bold font-mono text-accent-bronze dark:text-accent-gold">{stat.num}</div>
                  <div className="text-[10px] text-neutral-400 leading-tight mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase mb-2">Active Stacks</div>
            <div className="flex flex-wrap gap-1.5">
              {['Python', 'React', 'Node.js', 'PostgreSQL', 'Scikit-Learn', 'Llama 3'].map((stack) => (
                <span key={stack} className="px-2 py-0.5 text-[10px] font-mono bg-neutral-100 dark:bg-neutral-900 text-neutral-500 rounded">
                  {stack}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED PROJECTS SECTION */}
      <section id="projects" className="max-w-7xl mx-auto px-6 scroll-mt-24 space-y-16">
        <div className="flex flex-wrap items-end justify-between gap-4 thin-border-b pb-6">
          <div>
            <span className="font-mono text-xs text-accent-bronze dark:text-accent-gold">01 // Case Studies</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink-light dark:text-ink-dark mt-1">
              Selected Work
            </h2>
          </div>
          <p className="text-xs font-mono text-neutral-400 max-w-sm md:text-right">
            Deep-dive production case studies. Hover over cards to explore architecture, code structures, or live results.
          </p>
        </div>

        {/* Bespoke Asymmetrical Project Layouts */}
        <div className="space-y-24">
          
          {/* PROJECT 1: QuikCart POS & Backoffice (Internship Showcase) */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={fadeUp} 
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-proj-indigo tracking-widest uppercase">Project 01 / Internship Showcase</span>
                <span className="px-2 py-0.5 text-[9px] font-mono border border-proj-indigo/30 text-proj-indigo rounded bg-proj-indigo/5">Production Software</span>
              </div>
              <h3 className="font-serif text-3xl font-bold text-ink-light dark:text-ink-dark">
                QuikCart POS & Backoffice
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                An enterprise Point of Sale (POS) and Backoffice Reporting System developed during my software engineering internship at **Clozion**. Built stock forecasting algorithms, ASP.NET Core APIs, and optimized SQL Server procedures to resolve high-traffic analytics lags.
              </p>
              
              <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
                <span>📈 Stock Forecasting Module</span>
                <span>⚡ SQL Procedures &lt;380ms</span>
                <span>🛡️ Role-Based Access Restrictions</span>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <Button onClick={() => navigate('/project/quikcart-pos')} variant="primary" className="bg-proj-indigo hover:bg-proj-indigo/90 text-white border-transparent" data-cursor="CASE">
                  <span>Read Case Study</span>
                </Button>
                <span className="text-xs text-neutral-400 font-mono">Completed at Clozion</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              {/* Dynamic Interactive Module Panel */}
              <div className="w-full bg-neutral-50 dark:bg-neutral-900 thin-border rounded-lg overflow-hidden flex flex-col h-[340px]">
                {/* Tabs header */}
                <div className="bg-neutral-100 dark:bg-neutral-950 px-4 py-2 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs font-mono">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setQuikcartTab('admin')} 
                      className={`px-3 py-1 rounded text-[11px] transition-colors focus:outline-none cursor-pointer
                        ${quikcartTab === 'admin' 
                          ? 'bg-proj-indigo text-white font-bold' 
                          : 'text-neutral-500 hover:text-ink-light dark:hover:text-ink-dark'}`}
                    >
                      Admin Portal
                    </button>
                    <button 
                      onClick={() => setQuikcartTab('pos')} 
                      className={`px-3 py-1 rounded text-[11px] transition-colors focus:outline-none cursor-pointer
                        ${quikcartTab === 'pos' 
                          ? 'bg-proj-indigo text-white font-bold' 
                          : 'text-neutral-500 hover:text-ink-light dark:hover:text-ink-dark'}`}
                    >
                      POS Application
                    </button>
                  </div>
                  <span className="text-[10px] text-neutral-400 hidden sm:inline">branch_id: 04</span>
                </div>

                {/* Tab content panel */}
                <div className="p-5 flex-1 overflow-y-auto font-mono text-[11px] leading-relaxed">
                  {quikcartTab === 'admin' ? (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b border-neutral-200 dark:border-neutral-800 pb-2">
                        <span className="font-bold text-ink-light dark:text-ink-dark">CUSTOMER LOYALTY RANKING (TOP 5)</span>
                        <span className="text-[9px] text-proj-indigo border border-proj-indigo/30 px-1.5 py-0.5 rounded">Store Admin View</span>
                      </div>
                      <table className="w-full text-left text-neutral-500">
                        <thead>
                          <tr className="text-neutral-400 border-b border-neutral-200 dark:border-neutral-800 text-[10px]">
                            <th className="py-1">Rank</th>
                            <th>Code</th>
                            <th>Customer Name</th>
                            <th className="text-right">Spend</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-neutral-200 dark:border-neutral-800/40 text-ink-light dark:text-ink-dark font-semibold">
                            <td className="py-1 text-proj-indigo">#01</td>
                            <td>CUST-902</td>
                            <td>Kavy Amrutiya</td>
                            <td className="text-right">$14,250.50</td>
                          </tr>
                          <tr className="border-b border-neutral-200 dark:border-neutral-800/40">
                            <td className="py-1">#02</td>
                            <td>CUST-412</td>
                            <td>Amit Sharma</td>
                            <td className="text-right">$9,820.00</td>
                          </tr>
                          <tr className="border-b border-neutral-200 dark:border-neutral-800/40">
                            <td className="py-1">#03</td>
                            <td>CUST-815</td>
                            <td>Priya Patel</td>
                            <td className="text-right">$7,410.20</td>
                          </tr>
                          <tr className="border-b border-neutral-200 dark:border-neutral-800/40">
                            <td className="py-1">#04</td>
                            <td>CUST-104</td>
                            <td>Rajesh Mehta</td>
                            <td className="text-right">$5,290.00</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-200 dark:border-neutral-800 pb-2">
                        <span className="font-bold text-ink-light dark:text-ink-dark">TODAY'S STOCK (PREVIEW)</span>
                        <span className="text-[9px] text-[#22c55e] border border-green-500/30 px-1.5 py-0.5 rounded">Validated</span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="p-2 border border-neutral-200 dark:border-neutral-800 rounded flex justify-between items-center">
                          <span>Yoghurt Bucket (10 KG)</span>
                          <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded font-bold text-proj-indigo">12.5 Qty</span>
                        </div>
                        <div className="p-2 border border-neutral-200 dark:border-neutral-800 rounded flex justify-between items-center">
                          <span>Milk Packet (1 Liter)</span>
                          <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded font-bold text-proj-indigo">40.0 Qty</span>
                        </div>
                        <div className="p-2 border border-neutral-200 dark:border-neutral-800 rounded flex justify-between items-center text-neutral-400">
                          <span>Whole Wheat Bread Loaf</span>
                          <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded font-bold text-neutral-500">25.0 Qty</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* PROJECT 2: AI Excel Query System (Left Text, Right Code Console Layout) */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={fadeUp} 
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-mono text-proj-emerald tracking-widest uppercase">Project 02 / AI & Data</span>
              <h3 className="font-serif text-3xl font-bold text-ink-light dark:text-ink-dark">
                AI Excel Query System
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans">
                An AI analytical agent that parses spreadsheets using natural English commands. It leverages a local **Llama 3** instance and a custom-built Abstract Syntax Tree (AST) validation checker to compile and execute Python/Pandas code in a restricted scope safely.
              </p>
              
              <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
                <span>⚡ ~85% Query Success</span>
                <span>🔒 100% Unsafe Ops Blocked</span>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <Button onClick={() => navigate('/project/ai-excel-query')} variant="secondary" data-cursor="CASE">
                  <span>Read Case Study</span>
                </Button>
                <a href={projectsData[0].link} target="_blank" rel="noopener noreferrer" className="text-xs font-mono flex items-center gap-1 hover:text-accent-bronze dark:hover:text-accent-gold transition" data-cursor="CODE">
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              {/* Custom Console Graphic */}
              <div className="w-full bg-[#1e1e24] text-[#a9b1d6] font-mono text-[11px] rounded-lg shadow-xl overflow-hidden border border-neutral-700/50">
                <div className="bg-[#18181f] px-4 py-2 border-b border-neutral-800 flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span className="text-[10px] text-neutral-500 ml-2">ollama_sandbox.py</span>
                </div>
                <div className="p-5 space-y-3 leading-relaxed">
                  <div>
                    <span className="text-neutral-500"># User Input prompt</span>
                    <br />
                    <span className="text-proj-emerald">$</span> ollama query --dataset sales.csv --prompt <span className="text-yellow-200">"Total revenue for North region"</span>
                  </div>
                  <div>
                    <span className="text-neutral-500"># Compiling abstract tree (AST)...</span>
                    <br />
                    <span className="text-neutral-400">[AST Scanner]</span> checking Node <span className="text-cyan-400">Call</span>: df['Region'] == 'North'
                    <br />
                    <span className="text-neutral-400">[AST Scanner]</span> checking Node <span className="text-cyan-400">Attribute</span>: .sum()
                    <br />
                    <span className="text-[#9ece6a] font-bold">[AST Scanner] OK. Validated memory-safe Pandas slice.</span>
                  </div>
                  <div className="pt-2 border-t border-neutral-800">
                    <span className="text-neutral-500"># Output: df[df['Region'] == 'North']['Revenue'].sum()</span>
                    <br />
                    <span className="text-pink-400">Result:</span> <span className="text-white font-bold">$245,600.00</span>
                    <br />
                    <span className="text-neutral-500">Latency: 320ms</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* PROJECT 3: UniCollab (Right Text, Left Relational DB Scheme Layout) */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={fadeUp} 
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 order-2 lg:order-1">
              {/* Custom Database Schema Graphic */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-neutral-50 dark:bg-neutral-900 thin-border rounded font-mono text-[11px] leading-relaxed">
                  <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-2 mb-2">
                    <Database className="w-4 h-4 text-proj-cobalt" />
                    <span className="font-bold text-ink-light dark:text-ink-dark">TABLE: users</span>
                  </div>
                  <div className="space-y-1">
                    <div><span className="text-neutral-400">id</span> INTEGER <span className="text-accent-bronze font-bold">PK</span></div>
                    <div><span className="text-neutral-400">name</span> VARCHAR(100)</div>
                    <div><span className="text-neutral-400">email</span> VARCHAR(150) <span className="text-neutral-500">UNIQUE</span></div>
                    <div><span className="text-neutral-400">role</span> VARCHAR(20) <span className="text-neutral-500">("Student","Faculty")</span></div>
                    <div><span className="text-neutral-400">cgpa</span> NUMERIC(4,2)</div>
                  </div>
                </div>

                <div className="p-5 bg-neutral-50 dark:bg-neutral-900 thin-border rounded font-mono text-[11px] leading-relaxed">
                  <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-2 mb-2">
                    <Database className="w-4 h-4 text-proj-cobalt" />
                    <span className="font-bold text-ink-light dark:text-ink-dark">TABLE: projects</span>
                  </div>
                  <div className="space-y-1">
                    <div><span className="text-neutral-400">id</span> INTEGER <span className="text-accent-bronze font-bold">PK</span></div>
                    <div><span className="text-neutral-400">title</span> VARCHAR(150)</div>
                    <div><span className="text-neutral-400">creator_id</span> INTEGER <span className="text-proj-cobalt font-bold">FK ➔ users.id</span></div>
                    <div><span className="text-neutral-400">required_skills</span> TEXT[]</div>
                    <div><span className="text-neutral-400">status</span> VARCHAR(20) <span className="text-neutral-500">("Open","Closed")</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
              <span className="text-[10px] font-mono text-proj-cobalt tracking-widest uppercase">Project 03 / Full Stack</span>
              <h3 className="font-serif text-3xl font-bold text-ink-light dark:text-ink-dark">
                UniCollab
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans">
                A matchmaking registry platform for academic departments. Bridges student skill portfolios and professor research slots through optimized relational matching queries and secure multi-role JWT route gateways.
              </p>
              
              <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
                <span>🌐 15+ REST APIs Shipped</span>
                <span>⚡ &lt;30ms Match Query Latency</span>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <Button onClick={() => navigate('/project/unicollab')} variant="secondary" data-cursor="CASE">
                  <span>Read Case Study</span>
                </Button>
                <a href={projectsData[1].link} target="_blank" rel="noopener noreferrer" className="text-xs font-mono flex items-center gap-1 hover:text-accent-bronze dark:hover:text-accent-gold transition" data-cursor="CODE">
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* PROJECT 4: SMSHub (Left Text, Right Task Queues Layout) */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={fadeUp} 
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-mono text-proj-rose tracking-widest uppercase">Project 04 / Queue Backend</span>
              <h3 className="font-serif text-3xl font-bold text-ink-light dark:text-ink-dark">
                SMSHub
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans">
                An asynchronous bulk campaign dispatcher distributing notification tasks across multiple retail locations. Implements parallelized worker queues with rate-limit scheduling over integrated Twilio endpoints.
              </p>

              <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
                <span>📊 15,000+ daily bulk messages</span>
                <span>📋 Lock-free batch query updates</span>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <Button onClick={() => navigate('/project/smshub')} variant="secondary" data-cursor="CASE">
                  <span>Read Case Study</span>
                </Button>
                <a href={projectsData[3].link} target="_blank" rel="noopener noreferrer" className="text-xs font-mono flex items-center gap-1 hover:text-accent-bronze dark:hover:text-accent-gold transition" data-cursor="CODE">
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              {/* Custom Queue Worker Graphic */}
              <div className="w-full bg-[#1a1b26] text-[#c0caf5] font-mono text-[10px] rounded-lg p-5 border border-neutral-800 shadow-xl space-y-3">
                <div className="flex justify-between border-b border-neutral-800 pb-2">
                  <span className="font-bold text-[#f7768e]">WORKER MANAGER DAEMON</span>
                  <span className="text-[#9ece6a]">ONLINE</span>
                </div>
                
                <div className="space-y-1.5 leading-relaxed">
                  <div className="flex justify-between">
                    <span>[Worker Pool #1] Dispatching Twilio API - Branch A</span>
                    <span className="text-green-400">ACTIVE [1 msg/sec]</span>
                  </div>
                  <div className="flex justify-between">
                    <span>[Worker Pool #2] Dispatching Twilio API - Branch B</span>
                    <span className="text-green-400">ACTIVE [1 msg/sec]</span>
                  </div>
                  <div className="flex justify-between">
                    <span>[Queue status] Contacts uploaded: 1,450 rows</span>
                    <span className="text-yellow-400">QUEUEING [Batch size 100]</span>
                  </div>
                  <div className="w-full h-1 bg-neutral-800 rounded">
                    <div className="h-full bg-proj-rose rounded" style={{ width: '63%' }} />
                  </div>
                  <div className="flex justify-between text-neutral-400 text-[9px]">
                    <span>Processed: 920 sent / 12 failed</span>
                    <span>Progress: 63.4%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. ENGINEERING PHILOSOPHY SECTION */}
      <section id="philosophy" className="max-w-7xl mx-auto px-6 scroll-mt-24 space-y-12">
        <div className="thin-border-b pb-6">
          <span className="font-mono text-xs text-accent-bronze dark:text-accent-gold">02 // Mindset</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink-light dark:text-ink-dark mt-1">
            Engineering Philosophy
          </h2>
          <p className="text-sm font-mono text-neutral-400 mt-2">
            Building software that is practical, scalable, and built for real users.
          </p>
        </div>

        {/* Blueprint-inspired Connected Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden bg-paper-light dark:bg-paper-dark">
          
          {/* Card 1: Solve Real Problems */}
          <div className="p-8 border-b md:border-b md:border-r border-neutral-200 dark:border-neutral-800 space-y-4 relative overflow-hidden group transition-all duration-300 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/10">
            {/* Visual Accent - Emerald Lift Line */}
            <div className="absolute top-0 left-0 w-1 h-full bg-proj-emerald transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
            
            <div className="flex justify-between items-start">
              <span className="font-mono text-[10px] text-neutral-400">01 // Purpose</span>
              <div className="p-2 bg-proj-emerald/10 text-proj-emerald rounded-full">
                <Target className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-proj-emerald uppercase tracking-wider block font-bold">Build with Purpose</span>
              <h3 className="text-xl font-serif font-bold text-ink-light dark:text-ink-dark group-hover:translate-x-1 transition-transform">
                Solve Real Problems
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                I believe software should solve real business problems, not just demonstrate technical skills. Every feature should provide measurable value, improve workflows, and make users' lives easier.
              </p>
            </div>

            {/* Desktop Connective flow hint */}
            <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 bg-paper-light dark:bg-paper-dark border border-neutral-200 dark:border-neutral-800 rounded-full px-2 py-0.5 text-[8px] font-mono text-neutral-400">
              Requirements →
            </div>
          </div>

          {/* Card 2: Clean & Scalable Architecture */}
          <div className="p-8 border-b border-neutral-200 dark:border-neutral-800 space-y-4 relative overflow-hidden group transition-all duration-300 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/10">
            {/* Visual Accent - Indigo Lift Line */}
            <div className="absolute top-0 right-0 w-1 h-full bg-proj-indigo transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
            
            <div className="flex justify-between items-start">
              <span className="font-mono text-[10px] text-neutral-400">02 // Scale</span>
              <div className="p-2 bg-proj-indigo/10 text-proj-indigo rounded-full">
                <Layers className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-proj-indigo uppercase tracking-wider block font-bold">Design for Growth</span>
              <h3 className="text-xl font-serif font-bold text-ink-light dark:text-ink-dark group-hover:translate-x-1 transition-transform">
                Clean & Scalable Architecture
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                I focus on writing maintainable, modular, and scalable code. Whether developing REST APIs, databases, or frontend components, I prioritize clean architecture that can grow with future requirements.
              </p>
            </div>

            {/* Desktop Connective flow hint */}
            <div className="hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10 bg-paper-light dark:bg-paper-dark border border-neutral-200 dark:border-neutral-800 rounded-full px-2 py-0.5 text-[8px] font-mono text-neutral-400">
              Development ↓
            </div>
          </div>

          {/* Card 3: User-Centered Development */}
          <div className="p-8 border-b md:border-b-0 md:border-r border-neutral-200 dark:border-neutral-800 space-y-4 relative overflow-hidden group transition-all duration-300 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/10">
            {/* Visual Accent - Rose Lift Line */}
            <div className="absolute bottom-0 left-0 w-1 h-full bg-proj-rose transform scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300" />
            
            <div className="flex justify-between items-start">
              <span className="font-mono text-[10px] text-neutral-400">03 // People</span>
              <div className="p-2 bg-proj-rose/10 text-proj-rose rounded-full">
                <Users className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-proj-rose uppercase tracking-wider block font-bold">Users First</span>
              <h3 className="text-xl font-serif font-bold text-ink-light dark:text-ink-dark group-hover:translate-x-1 transition-transform">
                User-Centered Development
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                Good software isn't just functional—it should also be intuitive. I strive to create interfaces that are fast, accessible, and easy to use, ensuring technology works for people rather than the other way around.
              </p>
            </div>

            {/* Desktop Connective flow hint */}
            <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-paper-light dark:bg-paper-dark border border-neutral-200 dark:border-neutral-800 rounded-full px-2 py-0.5 text-[8px] font-mono text-neutral-400">
              Deployment ↑
            </div>
          </div>

          {/* Card 4: Continuous Learning */}
          <div className="p-8 space-y-4 relative overflow-hidden group transition-all duration-300 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/10">
            {/* Visual Accent - Bronze/Gold Lift Line */}
            <div className="absolute bottom-0 right-0 w-1 h-full bg-accent-bronze dark:bg-accent-gold transform scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300" />
            
            <div className="flex justify-between items-start">
              <span className="font-mono text-[10px] text-neutral-400">04 // Evolution</span>
              <div className="p-2 bg-accent-bronze/10 dark:bg-accent-gold/10 text-accent-bronze dark:text-accent-gold rounded-full">
                <BookOpen className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-accent-bronze dark:text-accent-gold uppercase tracking-wider block font-bold">Always Improving</span>
              <h3 className="text-xl font-serif font-bold text-ink-light dark:text-ink-dark group-hover:translate-x-1 transition-transform">
                Continuous Learning
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                Technology evolves quickly, and so do I. I'm constantly learning new tools, exploring AI, improving my engineering practices, and challenging myself through real-world projects.
              </p>
            </div>

            {/* Desktop Connective flow hint */}
            <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 bg-paper-light dark:bg-paper-dark border border-neutral-200 dark:border-neutral-800 rounded-full px-2 py-0.5 text-[8px] font-mono text-neutral-400">
              ← Feedback
            </div>
          </div>

        </div>
      </section>

      {/* 4. TIMELINE SECTION */}
      <section id="timeline" className="max-w-7xl mx-auto px-6 scroll-mt-24 space-y-16">
        <div className="thin-border-b pb-6">
          <span className="font-mono text-xs text-accent-bronze dark:text-accent-gold">03 // Academics & Certs</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink-light dark:text-ink-dark mt-1">
            Experience Timeline
          </h2>
        </div>

        <Timeline education={educationData} certifications={certificationsData} />
      </section>

      {/* 5. CURRENTLY BUILDING & TECH STACK SECTION */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Currently Building */}
        <div className="lg:col-span-5 space-y-6">
          <div className="thin-border-b pb-4">
            <span className="font-mono text-xs text-accent-bronze dark:text-accent-gold">Status widget</span>
            <h3 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark mt-1">
              Currently Building
            </h3>
          </div>
          
          <div className="p-6 bg-neutral-50 dark:bg-neutral-900 thin-border rounded-lg space-y-4 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="font-bold text-ink-light dark:text-ink-dark">Distributed DB Indexing Study</span>
            </div>
            
            <p className="text-xs text-neutral-500 font-sans leading-relaxed">
              I am currently diving deep into B-Tree structures vs LSM trees to optimize read/write trade-offs in local-first index configurations.
            </p>
            
            <div className="border-t border-neutral-200 dark:border-neutral-800 pt-3">
              <div className="text-[10px] text-neutral-400 mb-1">CURRENT LEARNING TARGETS:</div>
              <ul className="space-y-1 list-disc pl-4 text-neutral-500 font-sans">
                <li>B-Tree index compression algorithms</li>
                <li>Write-Ahead Logging (WAL) implementations</li>
                <li>WebAssembly storage layer hooks</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="lg:col-span-7 space-y-6">
          <div className="thin-border-b pb-4">
            <span className="font-mono text-xs text-accent-bronze dark:text-accent-gold">Toolkit</span>
            <h3 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark mt-1">
              Technology Stack
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skillsData.map((skillGroup, idx) => (
              <div key={idx} className="p-5 thin-border rounded hover:border-neutral-300 dark:hover:border-neutral-700 transition">
                <h4 className="text-xs font-mono tracking-wider text-accent-bronze dark:text-accent-gold uppercase font-bold mb-3">
                  {skillGroup.category}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {skillGroup.items.map((skill) => (
                    <span key={skill} className="px-2 py-1 text-xs bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 rounded font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT ME PREVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-b border-neutral-200 dark:border-neutral-800 py-16">
        <div className="lg:col-span-8 space-y-4">
          <span className="font-mono text-xs text-accent-bronze dark:text-accent-gold">04 // Who is Kavy?</span>
          <h2 className="font-serif text-3xl font-bold text-ink-light dark:text-ink-dark">
            Under the hood: How I solve problems
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans max-w-3xl">
            I don't just write markup. I focus on database queries, validation limits, async queuing limits, and building secure platforms. I approach software engineering from a first-principles perspective.
          </p>
        </div>
        <div className="lg:col-span-4 flex justify-start lg:justify-end">
          <Button onClick={() => navigate('/about')} variant="primary" data-cursor="ABOUT">
            <span>Read full biography</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact" className="max-w-3xl mx-auto px-6 scroll-mt-24 space-y-8 pb-16">
        <div className="text-center space-y-2">
          <span className="font-mono text-xs text-accent-bronze dark:text-accent-gold">05 // Let's collaborate</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink-light dark:text-ink-dark">
            Get in touch
          </h2>
          <p className="text-sm text-neutral-500 font-sans">
            I'm currently seeking software development or data science internships. Send a direct message below.
          </p>
        </div>

        {formSent ? (
          <div className="p-6 thin-border border-green-500/40 text-center rounded-lg bg-green-500/5 text-green-600 font-mono text-sm">
            ✓ Message transmitted successfully. I will reach out shortly.
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-xs font-mono text-neutral-400 uppercase">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleInputChange}
                  className="w-full bg-transparent px-4 py-3 text-sm thin-border rounded focus:outline-none focus:border-accent-gold text-ink-light dark:text-ink-dark"
                  placeholder="Alex Smith"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-mono text-neutral-400 uppercase">Your Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleInputChange}
                  className="w-full bg-transparent px-4 py-3 text-sm thin-border rounded focus:outline-none focus:border-accent-gold text-ink-light dark:text-ink-dark"
                  placeholder="alex@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="block text-xs font-mono text-neutral-400 uppercase">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                value={formState.message}
                onChange={handleInputChange}
                className="w-full bg-transparent px-4 py-3 text-sm thin-border rounded focus:outline-none focus:border-accent-gold text-ink-light dark:text-ink-dark leading-relaxed"
                placeholder="What project or role are you looking to collaborate on?"
              />
            </div>

            <div className="flex justify-center">
              <Button type="submit" variant="primary" data-cursor="SEND" className="w-full sm:w-auto">
                <span>Transmit Message</span>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
