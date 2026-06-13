import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Feather } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-indigo text-paper">
      {/* Ambient wing shapes */}
      <motion.div
        aria-hidden
        className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-marigold/10 blur-3xl"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-0 w-[320px] h-[320px] rounded-full bg-sage/10 blur-3xl"
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-28 md:pt-28 md:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-6 text-marigold-light text-sm font-medium tracking-widest uppercase"
        >
          <Feather size={16} />
          New wings, new possibilities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-medium leading-[1.05] max-w-3xl"
        >
          Every child deserves
          <span className="block italic text-marigold-light">room to grow.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-lg text-paper/70 max-w-xl leading-relaxed"
        >
          NayePankh works with communities across Uttar Pradesh on education,
          health, nutrition and livelihoods — small interventions, lasting change.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            to="/donate"
            className="inline-flex items-center gap-2 bg-marigold text-indigo font-display font-semibold px-7 py-3.5 rounded-full hover:bg-marigold-light transition-colors shadow-lg"
          >
            Donate Now <ArrowRight size={18} />
          </Link>
          <Link
            to="/volunteer"
            className="inline-flex items-center gap-2 border border-paper/30 text-paper font-display font-semibold px-7 py-3.5 rounded-full hover:bg-paper/10 transition-colors"
          >
            Join as Volunteer
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
