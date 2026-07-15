import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [text, setText] = useState('');
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (prefersReducedMotion || isTouchDevice) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseOver = (e) => {
      // Look for elements with data-cursor attribute
      const target = e.target.closest('[data-cursor]');
      if (target) {
        setHovered(true);
        setText(target.getAttribute('data-cursor') || '');
      } else {
        setHovered(false);
        setText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  if (prefersReducedMotion || isTouchDevice || hidden) return null;

  return (
    <div
      className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full flex items-center justify-center text-[9px] font-mono tracking-wider font-bold transition-all duration-250
        ${hovered 
          ? 'w-16 h-16 bg-accent-gold dark:bg-accent-gold text-paper-dark dark:text-paper-dark border border-accent-gold shadow-xl scale-100' 
          : 'w-4 h-4 bg-transparent border border-accent-gold/80 dark:border-accent-gold/80 scale-100'
        }`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
        transition: 'width 0.2s, height 0.2s, background-color 0.2s, transform 0.03s linear',
      }}
    >
      {hovered && <span className="animate-fade-in">{text}</span>}
    </div>
  );
}
