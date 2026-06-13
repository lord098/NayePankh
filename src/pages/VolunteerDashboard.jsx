import { motion } from "framer-motion";
import VolunteerCard from "../components/volunteer/VolunteerCard";
import EventCard from "../components/volunteer/EventCard";
import CertificateCard from "../components/volunteer/CertificateCard";
import { events } from "../utils/data";

const certificates = [
  { title: "Sunrise Classrooms — Painting Drive", date: "May 2026", hours: 6 },
  { title: "MobileMed Vans — Health Camp", date: "Apr 2026", hours: 8 },
  { title: "Skill Bridge — Onboarding Support", date: "Mar 2026", hours: 4 },
];

export default function VolunteerDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 md:py-16">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-10">
        <p className="text-marigold-dark font-semibold text-sm uppercase tracking-widest mb-2">
          Volunteer Dashboard
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-medium text-indigo">
          Welcome back, Rohit
        </h1>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <VolunteerCard
            name="Rohit Kumar"
            area="Lucknow, Uttar Pradesh"
            stats={{ hours: 86, events: 11, badges: 3 }}
          />

          <div>
            <h2 className="font-display text-lg font-semibold text-indigo mb-4">Certificates</h2>
            <div className="space-y-3">
              {certificates.map((c, i) => (
                <CertificateCard key={i} {...c} />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-display text-lg font-semibold text-indigo mb-4">Upcoming events</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {events.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>

          <div className="mt-10 bg-white border border-indigo/8 rounded-2xl p-6">
            <h3 className="font-display text-base font-semibold text-indigo mb-4">Your activity this year</h3>
            <div className="space-y-3">
              {["Education", "Health", "Events & Outreach"].map((cat, i) => {
                const pct = [62, 28, 10][i];
                return (
                  <div key={cat}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-ink/70">{cat}</span>
                      <span className="font-mono text-xs text-sage-dark">{pct}%</span>
                    </div>
                    <div className="wing-track">
                      <div className="wing-fill" style={{ transform: `scaleX(${pct / 100})` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
