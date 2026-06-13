import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, IndianRupee, Users, Megaphone, TrendingUp, X } from "lucide-react";
import AdminSidebar from "../components/admin/AdminSidebar";
import Topbar from "../components/admin/Topbar";
import DataTable from "../components/admin/DataTable";
import ModalForm from "../components/admin/ModalForm";
import DashboardStat from "../components/dashboard/DashboardStat";
import LineChartCard from "../components/dashboard/LineChartCard";
import { adminDonations, adminVolunteers, campaigns, monthlyDonations } from "../utils/data";

export default function AdminPanel() {
  const [active, setActive] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modal, setModal] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 flex gap-8">
      <AdminSidebar active={active} onChange={(id) => { setActive(id); setMobileOpen(false); }} />

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-indigo/40 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.25 }}
              className="fixed left-0 top-0 h-full z-50 lg:hidden"
            >
              <div className="relative">
                <AdminSidebar active={active} onChange={(id) => { setActive(id); setMobileOpen(false); }} />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="absolute top-6 right-3 text-paper"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 min-w-0">
        <Topbar active={active} onMenuClick={() => setMobileOpen(true)} />

        {active === "overview" && <OverviewSection />}
        {active === "donations" && <DonationsSection />}
        {active === "volunteers" && <VolunteersSection />}
        {active === "campaigns" && <CampaignsSection onAdd={() => setModal("campaign")} />}
        {active === "stories" && <StoriesSection onAdd={() => setModal("story")} />}
        {active === "settings" && <SettingsSection />}
      </div>

      <ModalForm open={modal === "campaign"} onClose={() => setModal(null)} title="Create campaign">
        <CampaignFormFields onClose={() => setModal(null)} />
      </ModalForm>

      <ModalForm open={modal === "story"} onClose={() => setModal(null)} title="New success story">
        <StoryFormFields onClose={() => setModal(null)} />
      </ModalForm>

      <ModalForm open={modal === "event"} onClose={() => setModal(null)} title="Create event">
        <EventFormFields onClose={() => setModal(null)} />
      </ModalForm>
    </div>
  );
}

function OverviewSection() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <DashboardStat label="Total donations (₹)" value="24.0L" change="+12.4%" icon={IndianRupee} accent="marigold" />
        <DashboardStat label="Active volunteers" value="620" change="+8.1%" icon={Users} accent="sage" />
        <DashboardStat label="Live campaigns" value={campaigns.length} icon={Megaphone} accent="indigo" />
        <DashboardStat label="Avg. monthly growth" value="14.8%" change="↑" icon={TrendingUp} accent="sage" />
      </div>
      <LineChartCard title="Monthly donations (₹)" data={monthlyDonations} dataKey="amount" color="#1B2A4A" valuePrefix="₹" />
    </div>
  );
}

function DonationsSection() {
  const columns = [
    { key: "id", label: "ID" },
    { key: "donor", label: "Donor" },
    { key: "campaign", label: "Campaign" },
    { key: "amount", label: "Amount", format: (v) => `₹${v.toLocaleString("en-IN")}` },
    { key: "date", label: "Date" },
    { key: "status", label: "Status" },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-ink/50">{adminDonations.length} donations</p>
      </div>
      <DataTable columns={columns} rows={adminDonations} />
    </div>
  );
}

function VolunteersSection() {
  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "area", label: "Area" },
    { key: "hours", label: "Hours logged" },
    { key: "status", label: "Status" },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-ink/50">{adminVolunteers.length} volunteers</p>
      </div>
      <DataTable
        columns={columns}
        rows={adminVolunteers}
        actions={() => (
          <div className="flex justify-end gap-2">
            <button className="text-indigo/50 hover:text-indigo" aria-label="Edit volunteer"><Pencil size={15} /></button>
            <button className="text-indigo/50 hover:text-red-500" aria-label="Remove volunteer"><Trash2 size={15} /></button>
          </div>
        )}
      />
    </div>
  );
}

function CampaignsSection({ onAdd }) {
  const columns = [
    { key: "title", label: "Campaign" },
    { key: "category", label: "Category" },
    { key: "raised", label: "Raised", format: (v) => `₹${v.toLocaleString("en-IN")}` },
    { key: "goal", label: "Goal", format: (v) => `₹${v.toLocaleString("en-IN")}` },
    { key: "volunteers", label: "Volunteers" },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-ink/50">{campaigns.length} campaigns</p>
        <button
          onClick={onAdd}
          className="inline-flex items-center gap-1.5 bg-marigold text-indigo font-display font-semibold text-sm px-4 py-2.5 rounded-full hover:bg-marigold-dark hover:text-white transition-colors"
        >
          <Plus size={15} /> New campaign
        </button>
      </div>
      <DataTable
        columns={columns}
        rows={campaigns}
        actions={() => (
          <div className="flex justify-end gap-2">
            <button className="text-indigo/50 hover:text-indigo" aria-label="Edit campaign"><Pencil size={15} /></button>
            <button className="text-indigo/50 hover:text-red-500" aria-label="Delete campaign"><Trash2 size={15} /></button>
          </div>
        )}
      />
    </div>
  );
}

const stories = [
  { id: 1, title: "From Anganwadi to Algebra", date: "2026-05-28", status: "Published" },
  { id: 2, title: "A Well Changes Everything", date: "2026-05-15", status: "Published" },
  { id: 3, title: "Stitching a New Future", date: "2026-06-01", status: "Draft" },
];

function StoriesSection({ onAdd }) {
  const columns = [
    { key: "title", label: "Title" },
    { key: "date", label: "Date" },
    { key: "status", label: "Status" },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-ink/50">{stories.length} posts</p>
        <button
          onClick={onAdd}
          className="inline-flex items-center gap-1.5 bg-marigold text-indigo font-display font-semibold text-sm px-4 py-2.5 rounded-full hover:bg-marigold-dark hover:text-white transition-colors"
        >
          <Plus size={15} /> New post
        </button>
      </div>
      <DataTable
        columns={columns}
        rows={stories.map((s) => ({ ...s, status: s.status === "Published" ? "Active" : "Onboarding" }))}
        actions={() => (
          <div className="flex justify-end gap-2">
            <button className="text-indigo/50 hover:text-indigo" aria-label="Edit post"><Pencil size={15} /></button>
            <button className="text-indigo/50 hover:text-red-500" aria-label="Delete post"><Trash2 size={15} /></button>
          </div>
        )}
      />
    </div>
  );
}

function SettingsSection() {
  return (
    <div className="bg-white border border-indigo/8 rounded-2xl p-6 md:p-8 max-w-lg space-y-5">
      <div>
        <label className="block text-sm font-semibold text-indigo mb-2">Organization name</label>
        <input className="input" defaultValue="NayePankh Foundation" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-indigo mb-2">Contact email</label>
        <input className="input" defaultValue="contact@nayepankh.org" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-indigo mb-2">80G registration number</label>
        <input className="input" defaultValue="AABCN1234D-80G-2024" />
      </div>
      <button className="bg-indigo text-paper font-display font-semibold px-6 py-3 rounded-full hover:bg-indigo-light transition-colors">
        Save changes
      </button>
    </div>
  );
}

function CampaignFormFields({ onClose }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onClose(); }} className="space-y-4">
      <input className="input" placeholder="Campaign title" required />
      <select className="input">
        <option>Education</option>
        <option>Health</option>
        <option>Food</option>
        <option>Livelihood</option>
        <option>Water</option>
      </select>
      <input className="input" placeholder="Goal amount (₹)" type="number" required />
      <textarea className="input" placeholder="Description" rows={3} required />
      <button type="submit" className="w-full bg-marigold text-indigo font-display font-semibold py-3 rounded-full hover:bg-marigold-dark hover:text-white transition-colors">
        Create campaign
      </button>
    </form>
  );
}

function StoryFormFields({ onClose }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onClose(); }} className="space-y-4">
      <input className="input" placeholder="Post title" required />
      <textarea className="input" placeholder="Write the story..." rows={5} required />
      <button type="submit" className="w-full bg-marigold text-indigo font-display font-semibold py-3 rounded-full hover:bg-marigold-dark hover:text-white transition-colors">
        Publish post
      </button>
    </form>
  );
}

function EventFormFields({ onClose }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onClose(); }} className="space-y-4">
      <input className="input" placeholder="Event title" required />
      <input className="input" placeholder="Location" required />
      <input className="input" type="date" required />
      <input className="input" placeholder="Available spots" type="number" required />
      <button type="submit" className="w-full bg-marigold text-indigo font-display font-semibold py-3 rounded-full hover:bg-marigold-dark hover:text-white transition-colors">
        Create event
      </button>
    </form>
  );
}
