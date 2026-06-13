import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Users, Calendar, ArrowRight, ArrowLeft } from "lucide-react";
import { campaigns } from "../utils/data";
import WingProgress from "../components/common/WingProgress";

export default function CampaignDetail() {
  const { id } = useParams();
  const campaign = campaigns.find((c) => c.id === id);

  if (!campaign) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-indigo mb-4">Campaign not found</h1>
        <Link to="/campaigns" className="text-marigold-dark font-semibold inline-flex items-center gap-1.5">
          <ArrowLeft size={16} /> Back to campaigns
        </Link>
      </div>
    );
  }

  const percent = (campaign.raised / campaign.goal) * 100;
  const deadline = new Date(campaign.deadline).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-10 py-12 md:py-16">
      <Link to="/campaigns" className="inline-flex items-center gap-1.5 text-sm text-ink/50 hover:text-indigo mb-6">
        <ArrowLeft size={15} /> All campaigns
      </Link>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden mb-8">
          <img src={campaign.image} alt={campaign.title} className="w-full h-full object-cover" />
          <span className="absolute top-4 left-4 bg-paper text-indigo text-xs font-semibold px-3 py-1.5 rounded-full font-display">
            {campaign.category}
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-1.5 text-sm text-ink/50 mb-3">
              <MapPin size={14} /> {campaign.location}
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-medium text-indigo mb-4 leading-tight">
              {campaign.title}
            </h1>
            <p className="text-ink/70 leading-relaxed mb-8">{campaign.description}</p>

            <h2 className="font-display text-xl font-semibold text-indigo mb-4">Latest updates</h2>
            <div className="space-y-4">
              {campaign.updates.map((u, i) => (
                <div key={i} className="bg-white border border-indigo/8 rounded-xl p-4">
                  <p className="text-xs text-marigold-dark font-mono mb-1">
                    {new Date(u.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                  <p className="text-sm text-ink/70">{u.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="bg-white border border-indigo/8 rounded-2xl p-6 sticky top-28">
              <p className="font-display text-2xl font-semibold text-indigo mb-1">
                ₹{campaign.raised.toLocaleString("en-IN")}
              </p>
              <p className="text-sm text-ink/50 mb-4">
                raised of ₹{campaign.goal.toLocaleString("en-IN")} goal
              </p>
              <WingProgress percent={percent} showLabel={false} />
              <p className="font-mono text-xs text-sage-dark mt-2 mb-6">{percent.toFixed(0)}% funded</p>

              <div className="space-y-3 text-sm text-ink/60 mb-6">
                <div className="flex items-center gap-2">
                  <Users size={15} /> {campaign.volunteers} volunteers involved
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={15} /> Goal date: {deadline}
                </div>
              </div>

              <Link
                to="/donate"
                className="w-full inline-flex items-center justify-center gap-2 bg-marigold text-indigo font-display font-semibold px-6 py-3.5 rounded-full hover:bg-marigold-dark hover:text-white transition-colors"
              >
                Donate to this campaign <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
