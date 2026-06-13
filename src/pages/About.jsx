import { motion } from "framer-motion";
import { Feather, MapPin, Users, Calendar } from "lucide-react";

const timeline = [
  { year: "2020", text: "Founded in Lucknow with a single after-school learning centre." },
  { year: "2022", text: "Launched our first mobile health van for remote villages." },
  { year: "2024", text: "Crossed 10,000 lives impacted across Uttar Pradesh." },
  { year: "2026", text: "Operating 6 active campaigns with 620+ volunteers." },
];

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-10 py-14 md:py-20">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-2xl mb-14">
        <Feather className="text-marigold mb-4" size={28} />
        <h1 className="font-display text-3xl md:text-5xl font-medium text-indigo leading-tight mb-4">
          New wings, built one community at a time.
        </h1>
        <p className="text-ink/60 leading-relaxed">
          NayePankh is a registered nonprofit working across education, health,
          nutrition, water access and livelihoods in Uttar Pradesh. We design
          every program with the people it serves — not for them.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white border border-indigo/8 rounded-2xl p-6 text-center">
          <MapPin className="text-marigold mx-auto mb-3" size={24} />
          <p className="font-display text-2xl font-semibold text-indigo">31</p>
          <p className="text-sm text-ink/50">Villages reached</p>
        </div>
        <div className="bg-white border border-indigo/8 rounded-2xl p-6 text-center">
          <Users className="text-marigold mx-auto mb-3" size={24} />
          <p className="font-display text-2xl font-semibold text-indigo">620+</p>
          <p className="text-sm text-ink/50">Active volunteers</p>
        </div>
        <div className="bg-white border border-indigo/8 rounded-2xl p-6 text-center">
          <Calendar className="text-marigold mx-auto mb-3" size={24} />
          <p className="font-display text-2xl font-semibold text-indigo">11</p>
          <p className="text-sm text-ink/50">Years of work</p>
        </div>
      </div>

      <h2 className="font-display text-2xl font-semibold text-indigo mb-8">Our journey</h2>
      <div className="space-y-6">
        {timeline.map((t, i) => (
          <motion.div
            key={t.year}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex gap-5"
          >
            <span className="font-display text-lg font-semibold text-marigold-dark w-16 flex-shrink-0">{t.year}</span>
            <p className="text-sm text-ink/70 leading-relaxed pt-0.5 border-l border-indigo/10 pl-5">{t.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
