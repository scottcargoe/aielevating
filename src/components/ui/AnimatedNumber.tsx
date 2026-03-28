'use client';

import { useEffect, useState } from 'react';

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}

export function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  decimals = 2,
  className,
  duration = 1.5,
}: AnimatedNumberProps) {
  const [display, setDisplay] = useState('0.' + '0'.repeat(decimals));

  useEffect(() => {
    let current = 0;
    const startTime = Date.now();
    const totalDuration = duration * 1000;

    function easeOut(t: number) {
      // cubic ease out: t*(2-t)
      return t * (2 - t);
    }

    const raf = requestAnimationFrame(function tick() {
      const elapsed = Date.now() - startTime;
      const t = Math.min(elapsed / totalDuration, 1);
      current = value * easeOut(t);
      setDisplay(current.toFixed(decimals));
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setDisplay(value.toFixed(decimals));
      }
    });

    return () => cancelAnimationFrame(raf);
  }, [value, duration, decimals]);

  return (
    <span className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
