import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface AnimatedContentProps {
  children: ReactNode;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  reverse?: boolean;
  duration?: number;
  delay?: number;
  initialOpacity?: number;
  scale?: number;
  className?: string;
}

export default function AnimatedContent({
  children,
  distance = 22,
  direction = 'vertical',
  reverse = false,
  duration = 0.4,
  delay = 0,
  initialOpacity = 0,
  scale = 1,
  className = '',
}: AnimatedContentProps) {
  const offset = reverse ? -distance : distance;
  const initialPos = direction === 'vertical' ? { y: offset, x: 0 } : { x: offset, y: 0 };

  return (
    <motion.div
      initial={{ ...initialPos, opacity: initialOpacity, scale }}
      whileInView={{ x: 0, y: 0, opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
