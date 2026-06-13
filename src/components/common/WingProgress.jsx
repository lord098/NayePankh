import { motion } from "framer-motion";

/**
 * Signature progress element: an asymmetric "wing" shaped bar
 * with a tapered tip, used for campaign and dashboard progress.
 */
export default function WingProgress({ percent = 0, label, showLabel = true, className = "" }) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex items-center justify-between mb-2 text-sm">
          <span className="font-medium text-ink/70">{label}</span>
          <span className="font-mono text-xs font-semibold text-sage-dark">
            {clamped.toFixed(0)}%
          </span>
        </div>
      )}
      <div className="wing-track">
        <motion.div
          className="wing-fill"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: clamped / 100 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
