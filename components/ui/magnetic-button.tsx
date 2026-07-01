"use client";

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}

export default function MagneticButton({
  children,
  className = '',
  onClick,
  href,
}: MagneticButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent, currentRef: HTMLAnchorElement | HTMLButtonElement | null) => {
    if (!currentRef) return;

    const rect = currentRef.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    x.set(deltaX * 0.3);
    y.set(deltaY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const content = (
    <motion.span
      className="relative z-10 block"
      animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
      transition={{ type: 'spring', damping: 15, stiffness: 200 }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <motion.a
        ref={anchorRef}
        onMouseMove={(e) => handleMouseMove(e, anchorRef.current)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className={`magnetic-btn ${className}`}
        style={{ x: springX, y: springY }}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={(e) => handleMouseMove(e, buttonRef.current)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-btn ${className}`}
      style={{ x: springX, y: springY }}
      onClick={onClick}
    >
      {content}
    </motion.button>
  );
}
