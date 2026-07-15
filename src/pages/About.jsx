import React from 'react';
import { FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-6xl mx-auto px-6 space-y-20">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="text-xs font-sans font-medium text-accent-gold tracking-wide">
            Biography — Systems Engineer
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-ink-light dark:text-ink-dark leading-[1.1]">
            Curiosity driven, relational by default.
          </h1>
        </div>
        <Button href={personalInfo.resumeUrl} variant="secondary">
          <FileText className="w-4 h-4" />
          <span>Download CV</span>
        </Button>
      </section>

      {/* Main Content */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-border-light dark:border-border-dark pt-12">
        {/* Left: Summary & Stats */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          className="lg:col-span-4 space-y-8"
        >
          <div className="p-5 bg-white dark:bg-[#222222] border border-border-light dark:border-border-dark rounded-lg space-y-3">
            <div className="text-sm font-serif italic text-[#5E5E5E] leading-relaxed">
              "Kavy has a deep focus on backend reliability. He designed database schemas and AST query checkers that block remote code threats entirely."
            </div>
            <div className="text-[11px] font-sans text-[#5E5E5E]/70">
              — Collaboration Team Log
            </div>
          </div>

          <div className="space-y-0 font-sans text-sm">
            {[
              { label: 'Located in', value: 'Gujarat, India' },
              { label: 'Academics', value: 'CSPIT, CHARUSAT' },
              { label: 'SGPA', value: '7.75 / 10' },
              { label: 'Focus Area', value: 'Distributed Systems & AI' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between py-3 border-b border-border-light dark:border-border-dark">
                <span className="text-[#5E5E5E]">{item.label}</span>
                <span className="text-ink-light dark:text-ink-dark font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Philosophy Essays */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          className="lg:col-span-8 space-y-12 font-sans text-sm md:text-[15px] text-[#5E5E5E] dark:text-neutral-400 leading-relaxed"
        >
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-normal text-ink-light dark:text-ink-dark">
              How I Solve Problems
            </h3>
            <p>
              I believe in looking at software problems from first principles. When I built the <strong className="text-ink-light dark:text-ink-dark font-medium">AI Excel Query System</strong>, the core challenge wasn't querying the LLM—it was guaranteeing execution safety. Instead of introducing heavy Docker environments that raise startup delays by 1.2s, I built an AST-based parsing algorithm. It maps Python nodes to a safe subset of attributes, validating commands in under 2ms.
            </p>
            <p>
              For me, solving a problem means finding the most efficient layout. It means knowing when to decouple tasks using events, when to write complex SQL joins, and when to enforce client constraints.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-xl font-normal text-ink-light dark:text-ink-dark">
              Architecture Guidelines
            </h3>
            <p>I design backends with strict constraints:</p>
            <ul className="space-y-3 pl-0">
              <li className="flex gap-3">
                <span className="text-accent-gold mt-1.5 flex-shrink-0">·</span>
                <span><strong className="text-ink-light dark:text-ink-dark font-medium">Data Relational Strictness:</strong> Databases must guarantee integrity. I use triggers, foreign keys, and indexes instead of relying on loose application-level validations.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent-gold mt-1.5 flex-shrink-0">·</span>
                <span><strong className="text-ink-light dark:text-ink-dark font-medium">Queue Isolation:</strong> Network requests, campaign dispatches, and heavy ML predictions must run outside user threads. I configure persistent queue workers to cycle records asynchronously.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent-gold mt-1.5 flex-shrink-0">·</span>
                <span><strong className="text-ink-light dark:text-ink-dark font-medium">API Restraint:</strong> APIs should return only what is needed, avoiding over-fetching and keeping latency down. I structure endpoints with uniform status fields and request boundaries.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-xl font-normal text-ink-light dark:text-ink-dark">
              Current Learning &amp; Aspirations
            </h3>
            <p>
              Right now, I'm expanding my skills in distributed system architectures—database partitioning strategies, distributed lock configurations, and key-value clustering mechanisms to understand how scale challenges are handled at high-traffic companies.
            </p>
            <p>
              My goal is to secure a software engineering internship where I can build and optimize enterprise backends, API routing pipelines, and intelligent tools alongside senior developers.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
