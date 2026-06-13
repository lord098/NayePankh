import { Feather, LayoutDashboard, HandHeart, Users, Megaphone, FileText, Settings } from "lucide-react";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "donations", label: "Donations", icon: HandHeart },
  { id: "volunteers", label: "Volunteers", icon: Users },
  { id: "campaigns", label: "Campaigns", icon: Megaphone },
  { id: "stories", label: "Stories & Blog", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function AdminSidebar({ active, onChange }) {
  return (
    <aside className="hidden lg:flex flex-col w-64 bg-indigo text-paper min-h-[calc(100vh-5rem)] sticky top-20 flex-shrink-0">
      <div className="flex items-center gap-2.5 px-6 py-6">
        <span className="flex items-center justify-center w-9 h-9 rounded-full bg-marigold text-indigo">
          <Feather size={16} strokeWidth={2.5} />
        </span>
        <span className="font-display text-lg font-semibold">Admin Panel</span>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              active === item.id
                ? "bg-marigold text-indigo"
                : "text-paper/70 hover:bg-paper/5 hover:text-paper"
            }`}
          >
            <item.icon size={17} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="px-6 py-6 text-xs text-paper/40">
        NayePankh Admin v1.0
      </div>
    </aside>
  );
}
