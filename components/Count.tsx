"use client";

import { useEffect, useRef, useState } from "react";

/** A figure that counts up to its new value. */
export function Count({ to, show }: { to: number; show: (n: number) => string }) {
  const [now, setNow] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    const start = performance.now(), begin = from.current;
    let frame = requestAnimationFrame(function tick(t) {
      const k = Math.min(1, Math.max(0, (t - start) / 700));
      from.current = Math.round(begin + (to - begin) * (1 - (1 - k) ** 3));
      setNow(from.current);
      if (k < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return <>{show(now)}</>;
}
