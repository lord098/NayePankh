import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CampaignCard from "../campaign/CampaignCard";
import { campaigns } from "../../utils/data";

export default function FeaturedCampaigns() {
  const featured = campaigns.slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-28 bg-indigo/[0.03] rounded-3xl my-4">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-marigold-dark font-semibold text-sm uppercase tracking-widest mb-3">
            Active campaigns
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-indigo">
            Where your support goes right now
          </h2>
        </div>
        <Link
          to="/campaigns"
          className="inline-flex items-center gap-1.5 text-indigo font-display font-semibold hover:text-marigold-dark transition-colors"
        >
          View all campaigns <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((c, i) => (
          <CampaignCard campaign={c} index={i} key={c.id} />
        ))}
      </div>
    </section>
  );
}
