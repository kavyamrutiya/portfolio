import React from 'react';
import { BookOpen, Award, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Timeline({ education, certifications }) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Education Timeline */}
      <div className="lg:col-span-7">
        <h3 className="font-serif text-2xl mb-8 flex items-center gap-3 text-ink-light dark:text-ink-dark">
          <BookOpen className="w-5 h-5 text-accent-bronze dark:text-accent-gold" />
          <span>Academic Foundation</span>
        </h3>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative pl-6 border-l border-neutral-200 dark:border-neutral-800 space-y-12"
        >
          {education.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative"
            >
              {/* Vertical node marker */}
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border border-neutral-300 dark:border-neutral-700 bg-paper-light dark:bg-paper-dark flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-bronze dark:bg-accent-gold" />
              </span>

              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs text-accent-bronze dark:text-accent-gold flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.year}
                </span>
                {item.badge && (
                  <span className="px-2 py-0.5 text-[9px] font-mono border border-accent-gold/40 text-accent-bronze dark:text-accent-gold rounded-full bg-accent-gold/5">
                    {item.badge}
                  </span>
                )}
              </div>

              <h4 className="text-base font-bold text-ink-light dark:text-ink-dark">
                {item.role}
              </h4>
              <p className="text-xs text-neutral-400 font-mono mb-3">
                {item.org}
              </p>
              
              <div
                className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans"
                dangerouslySetInnerHTML={{ __html: item.detail }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Certifications (Visual grids) */}
      <div className="lg:col-span-5">
        <h3 className="font-serif text-2xl mb-8 flex items-center gap-3 text-ink-light dark:text-ink-dark">
          <Award className="w-5 h-5 text-accent-bronze dark:text-accent-gold" />
          <span>Professional Certifications</span>
        </h3>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-4"
        >
          {certifications.map((item, idx) => (
            <motion.a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              className="block p-5 thin-border rounded hover:border-accent-bronze dark:hover:border-accent-gold hover:shadow-md transition-all duration-300 group"
              data-cursor="VERIFY"
            >
              <div className="flex items-start gap-4">
                <span className="p-3 bg-neutral-50 dark:bg-neutral-900 thin-border rounded text-xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-ink-light dark:text-ink-dark truncate group-hover:text-accent-bronze dark:group-hover:text-accent-gold transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-neutral-400 font-mono mt-1">
                    {item.issuer}
                  </p>
                  <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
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
