import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(target, inView, isDecimal, duration = 1.6) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const raw = eased * target;
      setValue(isDecimal ? Math.round(raw * 10) / 10 : Math.floor(raw));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration, isDecimal]);

  return value;
}

export default function StatCard({ value, suffix = "", label, accent = "marigold" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const isDecimal = !Number.isInteger(value);
  const count = useCountUp(value, inView, isDecimal);

  const accentColor = {
    marigold: "#F2A53C",
    sage: "#7BA88A",
    indigo: "#2C4270",
  }[accent];

  return (
    <div ref={ref} className="text-center md:text-left">
      <p className="font-display text-5xl md:text-6xl font-medium text-indigo tabular-nums">
        {isDecimal ? count.toFixed(1) : count.toLocaleString()}
        <span className="text-3xl md:text-4xl">{suffix}</span>
      </p>
      <div className="relative inline-block mt-2">
        <p className="text-sm md:text-base text-ink/60 font-medium pb-1.5">{label}</p>
        <motion.svg
          viewBox="0 0 120 8"
          className="w-full h-2 absolute -bottom-0.5 left-0"
          preserveAspectRatio="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.path
            d="M2 5 C 30 1, 60 7, 90 3 C 100 1.5, 110 4, 118 2"
            stroke={accentColor}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </motion.svg>
      </div>
    </div>
  );
}
