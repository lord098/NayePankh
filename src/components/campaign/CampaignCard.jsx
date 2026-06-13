import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Users } from "lucide-react";
import WingProgress from "../common/WingProgress";

export default function CampaignCard({ campaign, index = 0 }) {
  const percent = (campaign.raised / campaign.goal) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group bg-white rounded-2xl overflow-hidden border border-indigo/8 shadow-sm hover:shadow-lg transition-shadow"
    >
      <Link to={`/campaigns/${campaign.id}`} className="block">
        <div className="relative h-48 overflow-hidden">
          <img
            src={campaign.image}
            alt={campaign.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 bg-paper/95 text-indigo text-xs font-semibold px-3 py-1 rounded-full font-display">
            {campaign.category}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-1.5 text-xs text-ink/50 mb-2">
            <MapPin size={13} />
            {campaign.location}
          </div>
          <h3 className="font-display text-lg font-semibold text-indigo mb-2 group-hover:text-marigold-dark transition-colors">
            {campaign.title}
          </h3>
          <p className="text-sm text-ink/60 leading-relaxed mb-4 line-clamp-2">
            {campaign.description}
          </p>

          <WingProgress percent={percent} label={`₹${campaign.raised.toLocaleString("en-IN")} raised`} />

          <div className="flex items-center justify-between mt-3 text-xs text-ink/50">
            <span>Goal: ₹{campaign.goal.toLocaleString("en-IN")}</span>
            <span className="flex items-center gap-1">
              <Users size={13} /> {campaign.volunteers} volunteers
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
