import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'motion/react';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
}

export function AnimatedCounter({ value, durationMs = 1100 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const tokens = useMemo(() => {
    const parts: Array<{ type: 'text'; text: string } | { type: 'num'; target: number }> = [];
    const regex = /\d+/g;
    let lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(value)) !== null) {
      if (m.index > lastIndex) {
        parts.push({ type: 'text', text: value.slice(lastIndex, m.index) });
      }
      parts.push({ type: 'num', target: Number.parseInt(m[0], 10) });
      lastIndex = m.index + m[0].length;
    }
    if (lastIndex < value.length) {
      parts.push({ type: 'text', text: value.slice(lastIndex) });
    }
    return parts;
  }, [value]);

  const hasNumbers = tokens.some((t) => t.type === 'num');
  const [progress, setProgress] = useState(hasNumbers ? 0 : 1);

  useEffect(() => {
    if (!hasNumbers) return;
    if (!isInView) {
      setProgress(0);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(eased);
      if (raw < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setProgress(1);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [durationMs, hasNumbers, isInView]);

  if (!hasNumbers) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref} className="tabular-nums">
      {tokens.map((token, idx) =>
        token.type === 'text' ? (
          <span key={idx}>{token.text}</span>
        ) : (
          <span key={idx}>{Math.round(progress * token.target)}</span>
        )
      )}
    </span>
  );
}
