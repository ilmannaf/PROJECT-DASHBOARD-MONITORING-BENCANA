import { useState, useEffect, useRef } from "react";

function useCountUp(end, duration = 1400) {
  const [count, setCount] = useState(0);
  const prevEnd = useRef(0);

  useEffect(() => {
    const numEnd = Number(end) || 0;
    if (numEnd === prevEnd.current) return;
    const startVal = prevEnd.current;
    prevEnd.current = numEnd;
    if (numEnd === 0 && startVal === 0) return;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(startVal + (numEnd - startVal) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration]);

  return count;
}

export default function AnimatedNumber({ value, duration = 1400 }) {
  const display = useCountUp(value, duration);
  return (
    <span className="tabular-nums">
      {Number(display).toLocaleString("id-ID")}
    </span>
  );
}
