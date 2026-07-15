import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Code, Database, Globe, Cpu, AlertTriangle, CheckCircle, Clock, Search, Tag, ShoppingCart, BarChart } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import Button from '../components/Button';

export default function CaseStudy() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [activeSection, setActiveSection] = useState('overview');
  const [screenshotTab, setScreenshotTab] = useState('customer-info');

  // Load project based on ID
  useEffect(() => {
    const matchedProject = projectsData.find((p) => p.id === id);
    if (!matchedProject) {
      navigate('/404');
      return;
    }
    setProject(matchedProject);
    window.scrollTo(0, 0);
  }, [id, navigate]);

  // Determine sections based on project type
  const isQuikcart = id === 'quikcart-pos';

  const sections = isQuikcart
    ? [
        { id: 'overview', label: '1. Project Overview' },
        { id: 'business-problem', label: '2. Business Problem' },
        { id: 'existing-limitations', label: '3. Existing System Limitations' },
        { id: 'requirements-analysis', label: '4. Requirements Analysis' },
        { id: 'solution-design', label: '5. Solution Design' },
        { id: 'system-architecture', label: '6. System Architecture' },
        { id: 'database-design', label: '7. Database Design' },
        { id: 'api-architecture', label: '8. REST API Architecture' },
        { id: 'forecasting-algorithm', label: '9. Stock Forecasting Algorithm' },
        { id: 'stored-procedures', label: '10. SQL Stored Procedure Design' },
        { id: 'admin-modules', label: '11. Admin Portal Modules' },
        { id: 'pos-modules', label: '12. POS Modules' },
        { id: 'uiux-improvements', label: '13. UI/UX Improvements' },
        { id: 'technical-challenges', label: '14. Technical Challenges' },
        { id: 'performance-optimizations', label: '15. Performance Optimizations' },
        { id: 'testing-validation', label: '16. Testing & Validation' },
        { id: 'screenshots', label: '17. Screenshots Showcase' },
        { id: 'lessons-learned', label: '18. Lessons Learned' },
        { id: 'future-improvements', label: '19. Future Improvements' }
      ]
    : [
        { id: 'overview', label: '1. Overview' },
        { id: 'problem-requirements', label: '2. Problem & Scope' },
        { id: 'research-planning', label: '3. Research & Planning' },
        { id: 'architecture', label: '4. System Architecture' },
        { id: 'database-design', label: '5. Database Modeling' },
        { id: 'api-design', label: '6. API Specifications' },
        { id: 'challenges-tradeoffs', label: '7. Challenges & Trade-offs' },
        { id: 'results-lessons', label: '8. Outcomes & Lessons' }
      ];

  // Observer to highlight active section in sidebar
  useEffect(() => {
    if (!project) return;

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el) observer.unobserve(el);
      });
    };
  }, [project, sections]);

  if (!project) return null;

  const { theme, details } = project;

  return (
    <div className="pt-24 pb-20">
      {/* Project Banner Header */}
      <section 
        className="w-full border-b border-neutral-200 dark:border-neutral-800 py-16 transition-colors duration-300"
        style={{ backgroundColor: `${theme.bgLight}12` }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-xs font-mono text-neutral-500 hover:text-ink-light dark:hover:text-ink-dark mb-8 transition"
            data-cursor="BACK"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to selected work</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span 
                  className="px-2.5 py-0.5 text-[10px] font-mono rounded-full border"
                  style={{ borderColor: theme.accent, color: theme.accent, backgroundColor: `${theme.accent}15` }}
                >
                  {project.category}
                </span>
                <span className="text-xs text-neutral-400 font-mono">Case study #{project.num}</span>
              </div>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-ink-light dark:text-ink-dark tracking-tight">
                {project.title}
              </h1>
              <p className="text-base md:text-lg text-neutral-500 leading-relaxed font-sans max-w-3xl font-medium">
                {project.subtitle}
              </p>
            </div>

            {/* Spec Sheet Table */}
            <div className="lg:col-span-4 p-5 thin-border rounded bg-paper-light dark:bg-paper-dark space-y-4 font-mono text-xs text-neutral-500">
              <div className="border-b border-neutral-200 dark:border-neutral-800 pb-2 flex justify-between">
                <span>STACK:</span>
                <span className="text-ink-light dark:text-ink-dark font-bold text-right truncate max-w-[200px]">
                  {project.stack.slice(0, 3).join(', ')}
                </span>
              </div>
              <div className="border-b border-neutral-200 dark:border-neutral-800 pb-2 flex justify-between">
                <span>METRIC:</span>
                <span className="text-ink-light dark:text-ink-dark font-bold text-right">
                  {project.metrics[0]}
                </span>
              </div>
              <div className="flex justify-between">
                <span>SOURCE:</span>
                {project.link !== '#' ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-accent-bronze dark:text-accent-gold hover:underline font-bold">
                    GitHub Codebase ↗
                  </a>
                ) : (
                  <span className="text-neutral-400 italic">Proprietary Internship NDA</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16">
        {/* Left Column: Sticky Side Navigation */}
        <aside className="lg:col-span-3 hidden lg:block">
          <div className="sticky top-24 space-y-3 border-l border-neutral-200 dark:border-neutral-800 pl-4 py-1 max-h-[80vh] overflow-y-auto">
            <div className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase mb-3">
              Case Sections
            </div>
            {sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => {
                  document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                  if (window.lenis) window.lenis.scrollTo(`#${sec.id}`);
                }}
                className={`block text-left text-[11px] font-mono py-1 transition-all focus:outline-none w-full truncate
                  ${activeSection === sec.id 
                    ? 'text-ink-light dark:text-ink-dark font-bold translate-x-1' 
                    : 'text-neutral-400 hover:text-ink-light dark:hover:text-ink-dark'
                  }`}
                style={{
                  color: activeSection === sec.id ? theme.accent : '',
                  borderLeft: activeSection === sec.id ? `2px solid ${theme.accent}` : '',
                  paddingLeft: activeSection === sec.id ? '8px' : '0px',
                  marginLeft: activeSection === sec.id ? '-10px' : '0px'
                }}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Right Column: Narrative Case Details */}
        <div className="lg:col-span-9 space-y-16 max-w-3xl">
          
          {/* RENDER QUIKCART SPECIFIC 19 SECTIONS */}
          {isQuikcart ? (
            <>
              {/* 1. Overview */}
              <div id="overview" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">1. Project Overview</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.overview}
                </p>
              </div>

              {/* 2. Business Problem */}
              <div id="business-problem" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">2. Business Problem</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.problem}
                </p>
              </div>

              {/* 3. Existing System Limitations */}
              <div id="existing-limitations" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">3. Existing System Limitations</h2>
                <div className="p-5 thin-border border-red-500/25 bg-red-500/[0.02] rounded-lg space-y-3 font-mono text-xs text-neutral-500">
                  {details.existingSystemLimitations.map((lim, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                      <span>{lim}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Requirements Analysis */}
              <div id="requirements-analysis" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">4. Requirements Analysis</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {details.requirements.map((req, i) => (
                    <li key={i} className="p-3 bg-neutral-50 dark:bg-neutral-900 thin-border rounded text-xs text-neutral-500 leading-normal flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-bronze dark:bg-accent-gold mt-1.5 flex-shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5. Solution Design */}
              <div id="solution-design" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">5. Solution Design</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.solutionDesign}
                </p>
              </div>

              {/* 6. System Architecture */}
              <div id="system-architecture" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">6. System Architecture</h2>
                <div className="space-y-3">
                  {details.architecture.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 thin-border rounded hover:border-neutral-300 dark:hover:border-neutral-700 transition">
                      <span className="w-6 h-6 rounded bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center font-mono text-[10px] text-neutral-400 flex-shrink-0 thin-border">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-normal font-medium">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Database Design */}
              <div id="database-design" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
                  <Database className="w-5 h-5" style={{ color: theme.accent }} />
                  <span>7. Database Design</span>
                </h2>
                <div className="w-full bg-[#1e1e24] text-[#a9b1d6] font-mono text-[11px] rounded-lg overflow-hidden border border-neutral-700/50 shadow-md">
                  <div className="bg-[#18181f] px-4 py-2 border-b border-neutral-800 flex justify-between items-center text-[10px] text-neutral-500">
                    <span>SQL Server Tables Schema</span>
                    <span className="text-proj-indigo">schema.sql</span>
                  </div>
                  <pre className="p-4 overflow-x-auto leading-relaxed">
                    <code>{details.databaseDesign.schema}</code>
                  </pre>
                </div>
              </div>

              {/* 8. REST API Architecture */}
              <div id="api-architecture" className="scroll-mt-24 space-y-6">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
                  <Globe className="w-5 h-5" style={{ color: theme.accent }} />
                  <span>8. REST API Architecture</span>
                </h2>
                <div className="space-y-4">
                  {details.apiDesign.endpoints.map((ep, idx) => (
                    <div key={idx} className="p-5 thin-border rounded-lg space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="px-2 py-0.5 bg-green-500/10 text-green-500 border border-green-500/20 text-[9px] font-mono font-bold rounded">
                          {ep.route.split(' ')[0]}
                        </span>
                        <span className="font-mono text-xs font-bold text-ink-light dark:text-ink-dark">{ep.route.split(' ')[1]}</span>
                        <span className="text-xs text-neutral-400 font-mono">— {ep.desc}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] font-mono text-neutral-400">
                        <div>
                          <div className="mb-1 uppercase tracking-wider text-[9px]">Request:</div>
                          <pre className="bg-[#18181f] p-3 rounded text-[#a9b1d6] overflow-x-auto leading-relaxed">
                            <code>{ep.request}</code>
                          </pre>
                        </div>
                        <div>
                          <div className="mb-1 uppercase tracking-wider text-[9px]">Response:</div>
                          <pre className="bg-[#18181f] p-3 rounded text-[#a9b1d6] overflow-x-auto leading-relaxed">
                            <code>{ep.response}</code>
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 9. Stock Forecasting Algorithm */}
              <div id="forecasting-algorithm" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
                  <Cpu className="w-5 h-5" style={{ color: theme.accent }} />
                  <span>9. Stock Forecasting Algorithm</span>
                </h2>
                <div className="p-6 bg-neutral-50 dark:bg-neutral-900 thin-border rounded-lg space-y-4">
                  <div className="font-mono text-center text-sm font-bold text-proj-indigo p-3 bg-neutral-100 dark:bg-neutral-950 rounded">
                    Forecast = (Avg_Historical * W_DayOfWeek) * PromoMultiplier
                  </div>
                  <p className="text-sm text-neutral-500 leading-relaxed font-sans">
                    {details.forecastingAlgorithm}
                  </p>
                </div>
              </div>

              {/* 10. SQL Stored Procedure Design */}
              <div id="stored-procedures" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">10. SQL Stored Procedure Design</h2>
                <div className="w-full bg-[#1e1e24] text-[#a9b1d6] font-mono text-[11px] rounded-lg overflow-hidden border border-neutral-700/50 shadow-md">
                  <div className="bg-[#18181f] px-4 py-2 border-b border-neutral-800 flex justify-between items-center text-[10px] text-neutral-500">
                    <span>Stored Procedure Definition</span>
                    <span className="text-proj-indigo">GetCustomerLoyaltyRanking.sql</span>
                  </div>
                  <pre className="p-4 overflow-x-auto leading-relaxed">
                    <code>{details.storedProcedureDesign}</code>
                  </pre>
                </div>
              </div>

              {/* 11. Admin Portal Modules */}
              <div id="admin-modules" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">11. Admin Portal Modules</h2>
                <ul className="space-y-3 font-mono text-xs text-neutral-500">
                  {details.adminPortalModules.map((mod, i) => (
                    <li key={i} className="p-4 thin-border rounded-lg bg-neutral-50 dark:bg-neutral-900/30 flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-proj-indigo mt-1.5 flex-shrink-0" />
                      <span className="font-sans text-sm text-neutral-600 dark:text-neutral-300">{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 12. POS Modules */}
              <div id="pos-modules" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">12. POS Modules</h2>
                <ul className="space-y-3 font-mono text-xs text-neutral-500">
                  {details.posModules.map((mod, i) => (
                    <li key={i} className="p-4 thin-border rounded-lg bg-neutral-50 dark:bg-neutral-900/30 flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-proj-indigo mt-1.5 flex-shrink-0" />
                      <span className="font-sans text-sm text-neutral-600 dark:text-neutral-300">{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 13. UI/UX Improvements */}
              <div id="uiux-improvements" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">13. UI/UX Improvements</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.uiuxImprovements}
                </p>
              </div>

              {/* 14. Technical Challenges */}
              <div id="technical-challenges" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">14. Technical Challenges</h2>
                <div className="p-5 thin-border border-red-500/20 dark:border-red-500/10 rounded-lg space-y-3 bg-red-500/[0.02]">
                  <h3 className="text-sm font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span>SQL Lock Conflicts Resolve</span>
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                    {details.challenges}
                  </p>
                </div>
              </div>

              {/* 15. Performance Optimizations */}
              <div id="performance-optimizations" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">15. Performance Optimizations</h2>
                <div className="p-4 thin-border rounded-lg flex items-center gap-4 bg-neutral-50 dark:bg-neutral-900/40">
                  <Clock className="w-8 h-8 text-proj-indigo" />
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-wider uppercase text-neutral-400">Response Speed Decreases</h4>
                    <p className="text-xs text-neutral-500 font-sans mt-0.5">
                      {details.performance}
                    </p>
                  </div>
                </div>
              </div>

              {/* 16. Testing & Validation */}
              <div id="testing-validation" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">16. Testing & Validation</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.testingValidation}
                </p>
              </div>

              {/* 17. Screenshots Showcase */}
              <div id="screenshots" className="scroll-mt-24 space-y-6">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">17. Enterprise Screenshot Showcase</h2>
                <p className="text-sm text-neutral-500 font-sans">
                  Select a module from the dashboard controller tabs below to visualize the layout design structure built for checkouts and reports.
                </p>

                {/* Screenshot layout selectors */}
                <div className="flex flex-wrap gap-2 thin-border-b pb-4">
                  {[
                    { id: 'customer-info', label: 'Customer Info' },
                    { id: 'forecasting', label: 'Stock Forecast' },
                    { id: 'reg-report', label: 'Registration Report' },
                    { id: 'loyalty-ranking', label: 'Loyalty Ranking' },
                    { id: 'stock-preview', label: 'Today\'s Stock' },
                    { id: 'transaction', label: 'Transaction Module' },
                    { id: 'discount', label: 'Discount Module' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setScreenshotTab(tab.id)}
                      className={`px-3 py-1.5 rounded text-xs font-mono border focus:outline-none transition-colors cursor-pointer
                        ${screenshotTab === tab.id 
                          ? 'bg-proj-indigo text-white border-proj-indigo' 
                          : 'border-neutral-200 dark:border-neutral-800 text-neutral-400 hover:text-ink-light dark:hover:text-ink-dark'}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Mock UI Showcase box */}
                <div className="w-full h-[320px] bg-neutral-100 dark:bg-neutral-950 thin-border rounded-lg p-6 flex flex-col justify-between font-mono text-xs overflow-y-auto">
                  {screenshotTab === 'customer-info' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-300 dark:border-neutral-800 pb-2 text-ink-light dark:text-ink-dark">
                        <span className="font-bold flex items-center gap-2"><Search className="w-4 h-4 text-proj-indigo" /> CUSTOMER DETAILS LOOKUP</span>
                        <span className="text-[10px] text-neutral-400">POS Module #C-02</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[9px] text-neutral-400 block">SEARCH BY MOBILE:</label>
                          <div className="p-2 border border-neutral-300 dark:border-neutral-800 rounded font-bold text-ink-light dark:text-ink-dark bg-neutral-50 dark:bg-neutral-900">9173791888</div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] text-neutral-400 block">CUSTOMER STATUS:</label>
                          <div className="p-2 border border-green-500/30 text-green-500 rounded font-bold bg-green-500/5">Active Loyalty Tier</div>
                        </div>
                      </div>
                      <div className="p-3 border border-neutral-300 dark:border-neutral-800 rounded space-y-1 bg-neutral-50 dark:bg-neutral-900 text-[11px] text-neutral-500">
                        <div><span className="font-bold text-ink-light dark:text-ink-dark">Name:</span> Kavy Amrutiya</div>
                        <div><span className="font-bold text-ink-light dark:text-ink-dark">Total spend value:</span> $14,250.50</div>
                        <div><span className="font-bold text-ink-light dark:text-ink-dark">Loyalty Points Balance:</span> 4,520 Pts</div>
                      </div>
                    </div>
                  )}

                  {screenshotTab === 'forecasting' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-300 dark:border-neutral-800 pb-2 text-ink-light dark:text-ink-dark">
                        <span className="font-bold flex items-center gap-2"><BarChart className="w-4 h-4 text-proj-indigo" /> STOCK FORECAST ESTIMATES</span>
                        <span className="text-[10px] text-neutral-400">Admin Portal Module #F-01</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-3 border border-neutral-300 dark:border-neutral-800 rounded">
                          <span className="text-[9px] text-neutral-400">PREDICTED DEMAND</span>
                          <span className="block font-bold text-proj-indigo text-sm mt-1">125 units</span>
                        </div>
                        <div className="p-3 border border-neutral-300 dark:border-neutral-800 rounded">
                          <span className="text-[9px] text-neutral-400">SAFETY LIMIT</span>
                          <span className="block font-bold text-ink-light dark:text-ink-dark text-sm mt-1">40 units</span>
                        </div>
                        <div className="p-3 border border-neutral-300 dark:border-neutral-800 rounded">
                          <span className="text-[9px] text-neutral-400">REPLENISH SUGGESTION</span>
                          <span className="block font-bold text-green-500 text-sm mt-1">85 units</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-neutral-400 italic">
                        Calculated using historical average sales with Promo and seasonal variables.
                      </p>
                    </div>
                  )}

                  {screenshotTab === 'reg-report' && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b border-neutral-300 dark:border-neutral-800 pb-2 text-ink-light dark:text-ink-dark">
                        <span className="font-bold flex items-center gap-2"><Database className="w-4 h-4 text-proj-indigo" /> CUSTOMER REGISTRATION RECORD</span>
                        <button className="px-2 py-0.5 bg-neutral-200 dark:bg-neutral-800 text-[10px] text-neutral-500 hover:text-ink-light rounded border border-neutral-300 dark:border-neutral-700 cursor-pointer">Export Excel (.xlsx)</button>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-[10px] text-neutral-400 border-b border-neutral-200 dark:border-neutral-800 pb-1.5">
                        <span>Reg Date</span>
                        <span>Cust Code</span>
                        <span>Name</span>
                        <span className="text-right">Mobile</span>
                      </div>
                      <div className="space-y-1 text-neutral-500 text-[10px]">
                        <div className="grid grid-cols-4 gap-2">
                          <span>2026-07-10</span>
                          <span className="text-proj-indigo">CUST-804</span>
                          <span className="truncate">Rahul Sharma</span>
                          <span className="text-right">9825012345</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          <span>2026-07-09</span>
                          <span className="text-proj-indigo">CUST-803</span>
                          <span className="truncate">Sonia Gupta</span>
                          <span className="text-right">9173204958</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {screenshotTab === 'loyalty-ranking' && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b border-neutral-300 dark:border-neutral-800 pb-2 text-ink-light dark:text-ink-dark">
                        <span className="font-bold">LOYALTY DEMOGRAPHICS RANKING (TOP-50)</span>
                        <span className="text-[10px] text-neutral-400">Total Records: 50</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-[10px] text-neutral-400 border-b border-neutral-200 dark:border-neutral-800 pb-1">
                        <span>Rank</span>
                        <span>Cust Code</span>
                        <span>Name</span>
                        <span className="text-right">Cumulative Spend</span>
                      </div>
                      <div className="space-y-1.5 text-neutral-500 text-[10px]">
                        <div className="grid grid-cols-4 gap-2 text-ink-light dark:text-ink-dark font-bold">
                          <span className="text-proj-indigo">01</span>
                          <span>CUST-902</span>
                          <span>Kavy Amrutiya</span>
                          <span className="text-right">$14,250.50</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          <span>02</span>
                          <span>CUST-412</span>
                          <span>Amit Sharma</span>
                          <span className="text-right">$9,820.00</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {screenshotTab === 'stock-preview' && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b border-neutral-300 dark:border-neutral-800 pb-2 text-ink-light dark:text-ink-dark">
                        <span className="font-bold flex items-center gap-2"><ShoppingCart className="w-4 h-4 text-proj-indigo" /> TODAY'S OPERATIONAL STOCK PREVIEW</span>
                        <span className="text-[10px] text-neutral-400">Pre-run checklist</span>
                      </div>
                      <div className="space-y-2">
                        <div className="p-2 border border-neutral-200 dark:border-neutral-800 rounded flex justify-between items-center bg-neutral-50 dark:bg-neutral-900">
                          <span>Yoghurt Bucket (10 KG Size)</span>
                          <span className="text-proj-indigo font-bold">12.5 Qty</span>
                        </div>
                        <div className="p-2 border border-neutral-200 dark:border-neutral-800 rounded flex justify-between items-center bg-neutral-50 dark:bg-neutral-900">
                          <span>Milk Packet (1 Liter Size)</span>
                          <span className="text-proj-indigo font-bold">40.0 Qty</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {screenshotTab === 'transaction' && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b border-neutral-300 dark:border-neutral-800 pb-2 text-ink-light dark:text-ink-dark">
                        <span className="font-bold">POS TRANSACTION LOG SEARCH MODULE</span>
                        <span className="text-[10px] text-neutral-400">POS Invoice Scan</span>
                      </div>
                      <div className="p-3 border border-neutral-300 dark:border-neutral-800 rounded bg-neutral-50 dark:bg-neutral-900 space-y-1">
                        <div><span className="text-neutral-400">Search Invoice Query:</span> <span className="font-bold text-ink-light dark:text-ink-dark">INV-2026-904</span></div>
                        <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 mt-2 text-neutral-500 text-[10px]">
                          <div>Date: 2026-07-11</div>
                          <div>Total Amount: $82.50</div>
                          <div>Calculated Tax: $4.12</div>
                          <div>Discount: $10.00 (Promotion applied)</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {screenshotTab === 'discount' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-300 dark:border-neutral-800 pb-2 text-ink-light dark:text-ink-dark">
                        <span className="font-bold flex items-center gap-2"><Tag className="w-4 h-4 text-proj-indigo" /> POS DISCOUNT APPLICATOR</span>
                        <span className="text-[10px] text-[#22c55e]">Validation OK</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[9px] text-neutral-400">APPLIED PROMO CODE:</label>
                          <div className="p-2 border border-neutral-300 dark:border-neutral-800 rounded font-bold text-ink-light dark:text-ink-dark bg-neutral-50 dark:bg-neutral-900 mt-1">DISC-INT-15</div>
                        </div>
                        <div>
                          <label className="text-[9px] text-neutral-400">RETAINER DISCOUNT VALUE:</label>
                          <div className="p-2 border border-neutral-300 dark:border-neutral-800 rounded font-bold text-proj-indigo bg-neutral-50 dark:bg-neutral-900 mt-1">15% OFF TOTAL</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="text-[9px] text-neutral-400 text-right mt-2 font-mono">
                    * Renders Angular / ASP.NET client workflow mockup.
                  </div>
                </div>
              </div>

              {/* 18. Lessons Learned */}
              <div id="lessons-learned" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">18. Lessons Learned</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.lessonsLearned}
                </p>
              </div>

              {/* 19. Future Improvements */}
              <div id="future-improvements" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">19. Future Improvements</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.futureImprovements}
                </p>
              </div>
            </>
          ) : (
            <>
              {/* DEFAULT 8 SECTIONS FOR STANDARD PROJECTS */}
              <div id="overview" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">1. Overview</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.overview}
                </p>
              </div>

              <div id="problem-requirements" className="scroll-mt-24 space-y-6">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">2. Problem & Scope</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.problem}
                </p>
                <div className="space-y-3">
                  <h3 className="text-xs font-mono tracking-wider text-neutral-400 uppercase">Core Requirements:</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {details.requirements.map((req, i) => (
                      <li key={i} className="p-3 bg-neutral-50 dark:bg-neutral-900 thin-border rounded text-xs text-neutral-500 leading-normal flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-bronze dark:bg-accent-gold mt-1.5 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div id="research-planning" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">3. Research & Planning</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.research}
                </p>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans font-medium">
                  {details.planning}
                </p>
              </div>

              <div id="architecture" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">4. System Architecture</h2>
                <div className="space-y-3">
                  {details.architecture.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 thin-border rounded hover:border-neutral-300 dark:hover:border-neutral-700 transition">
                      <span className="w-6 h-6 rounded bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center font-mono text-[10px] text-neutral-400 flex-shrink-0 thin-border">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-normal font-medium">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div id="database-design" className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
                  <Database className="w-5 h-5" style={{ color: theme.accent }} />
                  <span>5. Database Modeling</span>
                </h2>
                <p className="text-xs font-mono text-neutral-400">
                  Database Engine: <span className="text-ink-light dark:text-ink-dark font-bold">{details.databaseDesign.engine}</span>
                </p>
                <div className="w-full bg-[#1e1e24] text-[#a9b1d6] font-mono text-[11px] rounded-lg overflow-hidden border border-neutral-700/50 shadow-md">
                  <div className="bg-[#18181f] px-4 py-2 border-b border-neutral-800 flex justify-between items-center text-[10px] text-neutral-500">
                    <span>SQL Schema Model</span>
                    <span>schema.sql</span>
                  </div>
                  <pre className="p-4 overflow-x-auto leading-relaxed">
                    <code>{details.databaseDesign.schema}</code>
                  </pre>
                </div>
              </div>

              <div id="api-design" className="scroll-mt-24 space-y-6">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
                  <Globe className="w-5 h-5" style={{ color: theme.accent }} />
                  <span>6. API Specifications</span>
                </h2>
                <p className="text-xs font-mono text-neutral-400">
                  Transport Protocol: <span className="text-ink-light dark:text-ink-dark font-bold">{details.apiDesign.protocol}</span>
                </p>
                <div className="space-y-6">
                  {details.apiDesign.endpoints.map((ep, idx) => (
                    <div key={idx} className="p-5 thin-border rounded-lg space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="px-2 py-0.5 bg-green-500/10 text-green-500 border border-green-500/20 text-[9px] font-mono font-bold rounded">
                          {ep.route.split(' ')[0]}
                        </span>
                        <span className="font-mono text-xs font-bold text-ink-light dark:text-ink-dark">{ep.route.split(' ')[1]}</span>
                        <span className="text-xs text-neutral-400 font-mono">— {ep.desc}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] font-mono text-neutral-400">
                        <div>
                          <div className="mb-1 uppercase tracking-wider text-[9px]">Request:</div>
                          <pre className="bg-[#18181f] p-3 rounded text-[#a9b1d6] overflow-x-auto leading-relaxed">
                            <code>{ep.request}</code>
                          </pre>
                        </div>
                        <div>
                          <div className="mb-1 uppercase tracking-wider text-[9px]">Response:</div>
                          <pre className="bg-[#18181f] p-3 rounded text-[#a9b1d6] overflow-x-auto leading-relaxed">
                            <code>{ep.response}</code>
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div id="challenges-tradeoffs" className="scroll-mt-24 space-y-8">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">7. Implementation Challenges & Trade-offs</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 thin-border border-red-500/20 dark:border-red-500/10 rounded-lg space-y-2 bg-red-500/[0.02]">
                    <h3 className="text-sm font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <span>Technical Challenge</span>
                    </h3>
                    <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                      {details.challenges}
                    </p>
                  </div>
                  <div className="p-5 thin-border border-yellow-500/20 dark:border-yellow-500/10 rounded-lg space-y-2 bg-yellow-500/[0.02]">
                    <h3 className="text-sm font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-yellow-500" />
                      <span>Architecture Trade-off</span>
                    </h3>
                    <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                      {details.tradeOffs}
                    </p>
                  </div>
                </div>
                <div className="p-4 thin-border rounded-lg flex items-center gap-4 bg-neutral-50 dark:bg-neutral-900/40">
                  <Clock className="w-8 h-8 text-neutral-400" />
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-wider uppercase text-neutral-400">Performance Budget</h4>
                    <p className="text-xs text-neutral-500 font-sans mt-0.5">
                      {details.performance}
                    </p>
                  </div>
                </div>
              </div>

              <div id="results-lessons" className="scroll-mt-24 space-y-6">
                <h2 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark">8. Outcomes, Lessons & Future Goals</h2>
                <div className="p-6 thin-border border-green-500/20 dark:border-green-500/10 rounded-lg bg-green-500/[0.02] space-y-4">
                  <h3 className="text-sm font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Measurable Results</span>
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                    {details.results}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans">
                  <div>
                    <h4 className="font-bold text-ink-light dark:text-ink-dark mb-1 text-xs font-mono uppercase tracking-wider text-neutral-400">Lessons Learned</h4>
                    <p className="text-xs leading-normal">{details.lessonsLearned}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-ink-light dark:text-ink-dark mb-1 text-xs font-mono uppercase tracking-wider text-neutral-400">Future Improvements</h4>
                    <p className="text-xs leading-normal">{details.futureImprovements}</p>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </section>

      {/* Footer Navigation */}
      <section className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-center">
        <Button onClick={() => navigate('/')} variant="secondary" data-cursor="WORK">
          <span>Back to Portfolio</span>
        </Button>
      </section>
    </div>
  );
}
