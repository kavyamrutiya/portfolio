import React from 'react';
import { BookOpen, Award, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Timeline({ education, certifications }) {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Education Timeline */}
      <div className="lg:col-span-7">
        <h3 className="font-serif text-xl mb-8 flex items-center gap-3 text-ink-light dark:text-ink-dark">
          <BookOpen className="w-4 h-4 text-accent-gold" />
          <span>Academic Foundation</span>
        </h3>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative pl-6 border-l border-border-light dark:border-border-dark space-y-10"
        >
          {education.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className="relative"
            >
              {/* Node marker */}
              <span className="absolute -left-[29px] top-1 w-3.5 h-3.5 rounded-full border-2 border-border-light dark:border-border-dark bg-paper-light dark:bg-paper-dark flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-gold" />
              </span>

              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-sans font-medium text-accent-gold flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {item.year}
                </span>
                {item.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-sans font-medium border border-accent-gold/30 text-accent-gold rounded-full bg-accent-gold/5">
                    {item.badge}
                  </span>
                )}
              </div>

              <h4 className="text-sm font-sans font-semibold text-ink-light dark:text-ink-dark">
                {item.role}
              </h4>
              <p className="text-xs text-[#5E5E5E] font-sans mb-2">
                {item.org}
              </p>
              
              <div
                className="text-sm text-[#5E5E5E] dark:text-neutral-400 leading-relaxed font-sans"
                dangerouslySetInnerHTML={{ __html: item.detail }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Certifications */}
      <div className="lg:col-span-5">
        <h3 className="font-serif text-xl mb-8 flex items-center gap-3 text-ink-light dark:text-ink-dark">
          <Award className="w-4 h-4 text-accent-gold" />
          <span>Professional Certifications</span>
        </h3>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="space-y-3"
        >
          {certifications.map((item, idx) => (
            <motion.a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className="block p-4 border border-border-light dark:border-border-dark rounded-lg hover:border-accent-gold/50 hover:shadow-sm transition-all duration-200 group"
            >
              <div className="flex items-start gap-3">
                <span className="p-2.5 bg-[#F8F7F4] dark:bg-[#2a2a2a] border border-border-light dark:border-border-dark rounded text-base group-hover:scale-105 transition-transform">
                  {item.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-sans font-medium text-ink-light dark:text-ink-dark truncate group-hover:text-accent-gold transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#5E5E5E] font-sans mt-0.5">
                    {item.issuer}
                  </p>
                  <p className="text-[11px] text-[#5E5E5E]/70 font-sans mt-0.5">
                    {item.date}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
