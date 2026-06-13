import { Search, Bell, Menu } from "lucide-react";

const titles = {
  overview: "Overview",
  donations: "Donations",
  volunteers: "Volunteers",
  campaigns: "Campaigns",
  stories: "Stories & Blog",
  settings: "Settings",
};

export default function Topbar({ active, onMenuClick }) {
  return (
    <div className="flex items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden text-indigo" aria-label="Open admin menu">
          <Menu size={22} />
        </button>
        <h1 className="font-display text-2xl md:text-3xl font-medium text-indigo">{titles[active]}</h1>
      </div>

      <div className="hidden md:flex items-center gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            placeholder="Search..."
            className="pl-9 pr-4 py-2 rounded-full border border-indigo/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-marigold/50 w-48"
          />
        </div>
        <button className="relative w-9 h-9 rounded-full bg-white border border-indigo/10 flex items-center justify-center text-indigo" aria-label="Notifications">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-marigold" />
        </button>
        <div className="w-9 h-9 rounded-full bg-indigo text-marigold-light flex items-center justify-center font-display font-semibold text-sm">
          A
        </div>
      </div>
    </div>
  );
}
