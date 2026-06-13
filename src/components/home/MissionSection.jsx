import { motion } from "framer-motion";
import { BookOpen, HeartPulse, Sprout } from "lucide-react";

const pillars = [
  {
    icon: BookOpen,
    title: "Education",
    text: "Classrooms, libraries and scholarships that keep children learning past the first dropout risk.",
  },
  {
    icon: HeartPulse,
    title: "Health",
    text: "Mobile clinics and maternal care bringing basic healthcare to villages without a doctor for miles.",
  },
  {
    icon: Sprout,
    title: "Livelihoods",
    text: "Skill-building and microenterprise support so families can earn their way out of dependency.",
  },
];

export default function MissionSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-28">
      <div className="max-w-2xl mb-14">
        <p className="text-marigold-dark font-semibold text-sm uppercase tracking-widest mb-3">
          Why we exist
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-medium text-indigo leading-tight">
          We believe lasting change starts at the doorstep, not the donor's desk.
        </h2>
        <p className="mt-4 text-ink/60 leading-relaxed">
          Since 2020, NayePankh has partnered with local leaders to design
          programs that communities actually ask for — and stay to see through.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-7 rounded-2xl bg-white border border-indigo/8"
          >
            <div className="w-12 h-12 rounded-full bg-indigo/5 flex items-center justify-center text-indigo mb-5">
              <p.icon size={22} />
            </div>
            <h3 className="font-display text-xl font-semibold text-indigo mb-2">
              {p.title}
            </h3>
            <p className="text-sm text-ink/60 leading-relaxed">{p.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
