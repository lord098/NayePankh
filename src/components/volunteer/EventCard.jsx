import { Calendar, MapPin, Users } from "lucide-react";

export default function EventCard({ event }) {
  const date = new Date(event.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="bg-white border border-indigo/8 rounded-xl p-5 flex flex-col gap-3">
      <h3 className="font-display font-semibold text-indigo text-base">{event.title}</h3>
      <div className="flex items-center gap-1.5 text-xs text-ink/50">
        <Calendar size={13} /> {date}
      </div>
      <div className="flex items-center gap-1.5 text-xs text-ink/50">
        <MapPin size={13} /> {event.location}
      </div>
      <div className="flex items-center justify-between mt-1">
        <span className="flex items-center gap-1.5 text-xs text-sage-dark font-medium">
          <Users size={13} /> {event.spots} spots left
        </span>
        <button className="text-xs font-display font-semibold px-4 py-2 rounded-full bg-marigold/15 text-marigold-dark hover:bg-marigold hover:text-indigo transition-colors">
          Sign up
        </button>
      </div>
    </div>
  );
}
