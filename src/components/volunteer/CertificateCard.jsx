import { Award, Download } from "lucide-react";

export default function CertificateCard({ title, date, hours }) {
  return (
    <div className="bg-white border border-indigo/8 rounded-xl p-5 flex items-center gap-4">
      <div className="w-11 h-11 rounded-full bg-marigold/15 flex items-center justify-center text-marigold-dark flex-shrink-0">
        <Award size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-indigo text-sm truncate">{title}</p>
        <p className="text-xs text-ink/50">
          {date} · {hours} hours
        </p>
      </div>
      <button
        className="text-indigo/50 hover:text-indigo transition-colors flex-shrink-0"
        aria-label={`Download certificate for ${title}`}
      >
        <Download size={18} />
      </button>
    </div>
  );
}
