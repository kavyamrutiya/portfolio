import React from 'react';

export default function Button({ children, href, onClick, className = '', variant = 'primary', ...props }) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-sans text-[13px] font-medium rounded-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2';
  
  const variants = {
    primary: 'bg-ink-light dark:bg-ink-dark text-paper-light dark:text-paper-dark hover:opacity-85 py-2.5 px-5 border border-transparent',
    secondary: 'border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark hover:border-accent-gold hover:text-accent-gold py-2.5 px-5',
    tertiary: 'text-ink-light dark:text-ink-dark hover:text-accent-gold py-1 px-0 underline underline-offset-4 decoration-border-light hover:decoration-accent-gold'
  };

  const finalClass = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={finalClass}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={finalClass}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
