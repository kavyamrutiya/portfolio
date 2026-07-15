import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function Button({ children, href, onClick, className = '', variant = 'primary', ...props }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Obtain boundary details
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Compute distance from cursor to center of the button
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    
    // Attract the interior components by 30% of pointer deviation
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = 'inline-flex items-center justify-center font-sans text-xs font-semibold uppercase tracking-wider rounded transition-all duration-300 focus:outline-none';
  
  const variants = {
    primary: 'bg-ink-light dark:bg-ink-dark text-paper-light dark:text-paper-dark hover:bg-accent-bronze dark:hover:bg-accent-gold py-3 px-6 border border-transparent shadow-sm',
    secondary: 'border border-neutral-300 dark:border-neutral-700 text-ink-light dark:text-ink-dark hover:border-accent-bronze dark:hover:border-accent-gold hover:text-accent-bronze dark:hover:text-accent-gold py-3 px-6',
    tertiary: 'text-ink-light dark:text-ink-dark hover:text-accent-bronze dark:hover:text-accent-gold py-1 px-0 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-current after:origin-left hover:after:scale-x-0 after:transition-transform'
  };

  const buttonContent = (
    <motion.span
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 180, damping: 12, mass: 0.1 }}
      className="flex items-center gap-2 pointer-events-none"
    >
      {children}
    </motion.span>
  );

  const finalClass = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={finalClass}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      className={finalClass}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      {...props}
    >
      {buttonContent}
    </button>
  );
}
