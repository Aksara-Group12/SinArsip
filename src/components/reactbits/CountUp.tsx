import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  decimals?: number;
  separator?: string;
  suffix?: string;
  className?: string;
}

export default function CountUp({
  to,
  from = 0,
  duration = 1.1,
  decimals = 0,
  separator = '.',
  suffix = '',
  className = '',
}: CountUpProps) {
  const [value, setValue] = useState(from);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let frameId = 0;
    const startTime = performance.now();
    const totalMs = duration * 1000;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / totalMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const raw = from + (to - from) * eased;
      const current = decimals > 0 ? Number(raw.toFixed(decimals)) : Math.round(raw);
      setValue(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [started, from, to, duration, decimals]);

  const fixed = decimals > 0 ? value.toFixed(decimals) : value.toString();
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = separator
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    : intPart;
  const formatted = decPart !== undefined ? `${formattedInt}.${decPart}` : formattedInt;

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
}
