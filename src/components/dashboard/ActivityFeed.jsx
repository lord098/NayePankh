import { HandHeart, Users, Megaphone } from "lucide-react";

const iconMap = {
  donation: { icon: HandHeart, color: "text-marigold-dark bg-marigold/15" },
  volunteer: { icon: Users, color: "text-sage-dark bg-sage/15" },
  campaign: { icon: Megaphone, color: "text-indigo bg-indigo/8" },
};

export default function ActivityFeed({ activity }) {
  return (
    <div className="bg-white border border-indigo/8 rounded-2xl p-5 md:p-6">
      <h3 className="font-display text-base font-semibold text-indigo mb-4">Recent activity</h3>
      <div className="space-y-4">
        {activity.map((a) => {
          const { icon: Icon, color } = iconMap[a.type];
          return (
            <div key={a.id} className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon size={14} />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-ink/80 leading-snug">{a.text}</p>
                <p className="text-xs text-ink/40 mt-0.5">{a.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
