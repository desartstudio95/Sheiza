import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface ParallaxMediaFrameProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export function ParallaxMediaFrame({
  children,
  className = '',
  intensity = 26,
}: ParallaxMediaFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  const y = useTransform(smoothProgress, [0, 1], [-intensity, intensity]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [1.1, 1.02, 1.08]);

  if (shouldReduceMotion) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, scale }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollProgressLineProps {
  className?: string;
}

export function ScrollProgressLine({ className = '' }: ScrollProgressLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'center 42%'],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return (
      <div
        aria-hidden="true"
        className={`h-px bg-[#D6A23A]/45 ${className}`}
      />
    );
  }

  return (
    <div ref={ref} aria-hidden="true" className={`overflow-hidden ${className}`}>
      <div className="h-px w-full bg-[#D6A23A]/20 relative">
        <motion.div
          style={{ scaleX }}
          className="absolute inset-0 origin-left bg-gradient-to-r from-[#D6A23A] via-[#E9A000] to-[#D6A23A]"
        />
      </div>
    </div>
  );
}

interface FloatingScrollAccentProps {
  children: React.ReactNode;
  className?: string;
}

export function FloatingScrollAccent({
  children,
  className = '',
}: FloatingScrollAccentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.3,
  });

  const y = useTransform(smooth, [0, 1], [18, -18]);
  const rotate = useTransform(smooth, [0, 1], [-5, 5]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y, rotate }} className={className}>
      {children}
    </motion.div>
  );
}
