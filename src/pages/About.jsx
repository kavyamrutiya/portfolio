import React from 'react';
import { Calendar, Briefcase, Compass, ShieldAlert, Award, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 space-y-20">
      {/* Editorial Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <span className="font-mono text-xs text-accent-bronze dark:text-accent-gold uppercase tracking-wider">
            Biography // Systems Engineer
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-ink-light dark:text-ink-dark leading-[1.1]">
            Curiosity driven, relational by default.
          </h1>
        </div>
        <div className="lg:col-span-4 lg:text-right pt-2">
          <Button href={personalInfo.resumeUrl} variant="secondary" data-cursor="RESUME">
            <FileText className="w-4 h-4" />
            <span>Download Curriculum Vitae</span>
          </Button>
        </div>
      </section>

      {/* Main Narrative Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-neutral-200 dark:border-neutral-800 pt-12">
        {/* Left Side: Editorial Quotes & Summary Stats */}
        <div className="lg:col-span-4 space-y-8">
          <div className="p-6 bg-neutral-50 dark:bg-neutral-900 thin-border rounded-lg space-y-4">
            <div className="text-sm font-serif italic text-neutral-500 leading-relaxed">
              "Kavy has a deep focus on backend reliability. He designed database schemas and AST query checkers that block remote code threats entirely."
            </div>
            <div className="text-[10px] font-mono text-neutral-400">
              — COLLABORATION TEAM LOG
            </div>
          </div>

          <div className="space-y-3 font-mono text-xs text-neutral-500">
            <div className="flex justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
              <span>LOCATED IN:</span>
              <span className="text-ink-light dark:text-ink-dark font-bold">Gujarat, India</span>
            </div>
            <div className="flex justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
              <span>ACADEMICS:</span>
              <span className="text-ink-light dark:text-ink-dark font-bold">CSPIT, CHARUSAT</span>
            </div>
            <div className="flex justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
              <span>SGPA:</span>
              <span className="text-ink-light dark:text-ink-dark font-bold">7.75 / 10 SGPA</span>
            </div>
            <div className="flex justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
              <span>FOCUS AREA:</span>
              <span className="text-ink-light dark:text-ink-dark font-bold">Distributed Systems & AI</span>
            </div>
          </div>
        </div>

        {/* Right Side: Philosophy Essays */}
        <div className="lg:col-span-8 space-y-10 font-sans text-sm md:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium">

          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
              <Compass className="w-5 h-5 text-accent-bronze" />
              <span>How I Solve Problems</span>
            </h3>
            <p>
              I believe in looking at software problems from first principles. When I built the <strong>AI Excel Query System</strong>, the core challenge wasn't querying the LLM—it was guaranteeing execution safety. Instead of introducing heavy Docker environments that raise startup delays by 1.2s, I built an AST-based parsing algorithm. It maps Python nodes to a safe subset of attributes, validating commands in under 2ms.
            </p>
            <p>
              For me, solving a problem means finding the most efficient layout. It means knowing when to decouple tasks using events, when to write complex SQL joins, and when to enforce client constraints.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-accent-bronze" />
              <span>My Software Architecture Guidelines</span>
            </h3>
            <p>
              I design backends with strict constraints:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Data Relational Strictness:</strong> Databases must guarantee data integrity. I use PostgreSQL or SQL Server triggers, foreign keys, and indexes instead of relying on loose application-level validations.
              </li>
              <li>
                <strong>Queue Isolation:</strong> Network requests, campaign dispatches, and heavy ML predictions must run outside user threads. I configure persistent database queue workers to cycle records asynchronously, keeping frontend UI interactions responsive.
              </li>
              <li>
                <strong>API Restraint:</strong> APIs should return only what is needed, avoiding over-fetching and keeping latency down. I structure endpoints with uniform status fields, error trace parameters, and request boundaries.
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-ink-light dark:text-ink-dark flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-accent-bronze" />
              <span>Current Learning & Aspirations</span>
            </h3>
            <p>
              Right now, I am expanding my skills in distributed system architectures. I am learning about database partitioning strategies, distributed lock configurations, and key-value clustering mechanisms to understand how scale challenges are handled at high-traffic companies.
            </p>
            <p>
              My goal is to secure a software engineering internship where I can build and optimize enterprise backends, API routing pipelines, and intelligent tools alongside senior developers.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
