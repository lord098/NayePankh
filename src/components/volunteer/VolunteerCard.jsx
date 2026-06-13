import { Clock, CalendarCheck, Award } from "lucide-react";

export default function VolunteerCard({ name, area, stats }) {
  return (
    <div className="bg-indigo text-paper rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-14 h-14 rounded-full bg-marigold text-indigo flex items-center justify-center font-display font-semibold text-xl">
          {name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
        </div>
        <div>
          <p className="font-display font-semibold text-lg">{name}</p>
          <p className="text-sm text-paper/60">{area}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-paper/5 rounded-xl py-3">
          <Clock size={16} className="mx-auto mb-1 text-marigold-light" />
          <p className="font-display text-lg font-semibold">{stats.hours}</p>
          <p className="text-[11px] text-paper/50">hours</p>
        </div>
        <div className="bg-paper/5 rounded-xl py-3">
          <CalendarCheck size={16} className="mx-auto mb-1 text-marigold-light" />
          <p className="font-display text-lg font-semibold">{stats.events}</p>
          <p className="text-[11px] text-paper/50">events</p>
        </div>
        <div className="bg-paper/5 rounded-xl py-3">
          <Award size={16} className="mx-auto mb-1 text-marigold-light" />
          <p className="font-display text-lg font-semibold">{stats.badges}</p>
          <p className="text-[11px] text-paper/50">badges</p>
        </div>
      </div>
    </div>
  );
}
