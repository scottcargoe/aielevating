'use client';

import { useEffect, useState } from 'react';

export function useAnimatedValue(target: number, duration = 1.5, decimals = 2) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const totalMs = duration * 1000;
    const startTime = Date.now();

    function easeOut(t: number) {
      return t * (2 - t);
    }

    const raf = requestAnimationFrame(function tick() {
      const elapsed = Date.now() - startTime;
      const t = Math.min(elapsed / totalMs, 1);
      const current = target * easeOut(t);
      setValue(parseFloat(current.toFixed(decimals)));
      if (t < 1) requestAnimationFrame(tick);
      else setValue(target);
    });

    return () => cancelAnimationFrame(raf);
  }, [target, duration, decimals]);

  return value;
}
