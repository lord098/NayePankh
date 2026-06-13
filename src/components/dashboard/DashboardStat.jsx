export default function DashboardStat({ label, value, change, icon: Icon, accent = "indigo" }) {
  const accentClasses = {
    indigo: "bg-indigo/8 text-indigo",
    marigold: "bg-marigold/15 text-marigold-dark",
    sage: "bg-sage/15 text-sage-dark",
  };

  return (
    <div className="bg-white border border-indigo/8 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${accentClasses[accent]}`}>
          <Icon size={18} />
        </div>
        {change && (
          <span className="text-xs font-mono font-semibold text-sage-dark">{change}</span>
        )}
      </div>
      <p className="font-display text-2xl font-semibold text-indigo">{value}</p>
      <p className="text-xs text-ink/50 mt-1">{label}</p>
    </div>
  );
}
