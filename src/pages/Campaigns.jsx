import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import CampaignCard from "../components/campaign/CampaignCard";
import { campaigns } from "../utils/data";

const categories = ["All", "Education", "Health", "Food", "Livelihood", "Water"];

export default function Campaigns() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return campaigns.filter((c) => {
      const matchCategory = category === "All" || c.category === category;
      const matchQuery =
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.location.toLowerCase().includes(query.toLowerCase());
      return matchCategory && matchQuery;
    });
  }, [query, category]);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10 max-w-2xl"
      >
        <p className="text-marigold-dark font-semibold text-sm uppercase tracking-widest mb-3">
          Campaigns
        </p>
        <h1 className="font-display text-3xl md:text-5xl font-medium text-indigo leading-tight">
          Find a cause that needs your wings
        </h1>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" size={18} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or location..."
            className="w-full pl-11 pr-4 py-3 rounded-full border border-indigo/10 bg-white focus:outline-none focus:ring-2 focus:ring-marigold/50 text-sm"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                category === cat
                  ? "bg-indigo text-paper"
                  : "bg-white text-ink/60 border border-indigo/10 hover:border-indigo/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-ink/50">
          <p className="font-display text-xl text-indigo mb-2">No campaigns found</p>
          <p className="text-sm">Try a different search term or category.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c, i) => (
            <CampaignCard campaign={c} index={i} key={c.id} />
          ))}
        </div>
      )}
    </div>
  );
}
