import React from 'react';
import { motion, useReducedMotion, Variants } from 'motion/react';
import { ScrollDirection, useScrollDirection } from '../hooks/useScrollDirection';

export type RevealVariant =
  | 'rise'
  | 'slide-left'
  | 'slide-right'
  | 'unfold'
  | 'scale';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}

const variantCache = new Map<RevealVariant, Variants>();

function getVariants(variant: RevealVariant): Variants {
  const existing = variantCache.get(variant);
  if (existing) return existing;

  const created: Variants = {
    hidden: (direction: ScrollDirection) => {
      const dirSign = direction === 'up' ? -1 : 1;
      switch (variant) {
        case 'slide-left':
          return {
            opacity: 0,
            x: -26,
            y: 10 * dirSign,
            scale: 0.985,
          };
        case 'slide-right':
          return {
            opacity: 0,
            x: 26,
            y: 10 * dirSign,
            scale: 0.985,
          };
        case 'unfold':
          return {
            opacity: 0,
            y: 26 * dirSign,
            scale: 0.97,
          };
        case 'scale':
          return {
            opacity: 0,
            y: 18 * dirSign,
            scale: 0.945,
          };
        case 'rise':
        default:
          return {
            opacity: 0,
            y: 24 * dirSign,
            scale: 0.985,
          };
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
    },
  };

  variantCache.set(variant, created);
  return created;
}

export function Reveal({
  children,
  delay = 0,
  variant = 'rise',
  className = '',
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const scrollDirection = useScrollDirection();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      custom={scrollDirection}
      variants={getVariants(variant)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.05 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
