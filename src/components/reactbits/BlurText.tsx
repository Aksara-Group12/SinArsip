import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';

interface BlurTextProps {
  text: string;
  delay?: number;
  duration?: number;
  className?: string;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
}

export default function BlurText({
  text = '',
  delay = 45,
  duration = 0.35,
  className = '',
  animateBy = 'words',
  direction = 'bottom',
}: BlurTextProps) {
  const elements = useMemo(
    () => (animateBy === 'words' ? text.split(' ') : text.split('')),
    [text, animateBy]
  );
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const initialY = direction === 'top' ? -16 : 16;

  return (
    <span ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {elements.map((segment, index) => (
        <motion.span
          key={index}
          initial={{ filter: 'blur(8px)', opacity: 0, y: initialY }}
          animate={
            inView
              ? { filter: 'blur(0px)', opacity: 1, y: 0 }
              : { filter: 'blur(8px)', opacity: 0, y: initialY }
          }
          transition={{
            duration,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-[transform,filter,opacity]"
        >
          {segment === ' ' ? '\u00A0' : segment}
          {animateBy === 'words' && index < elements.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  );
}
