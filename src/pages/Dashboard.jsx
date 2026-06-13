import { motion } from "framer-motion";
import { IndianRupee, Users, Megaphone, TrendingUp } from "lucide-react";
import DashboardStat from "../components/dashboard/DashboardStat";
import LineChartCard from "../components/dashboard/LineChartCard";
import PieChartCard from "../components/dashboard/PieChartCard";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import { monthlyDonations, volunteerActivity, recentActivity } from "../utils/data";

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 md:py-16">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-10">
        <p className="text-marigold-dark font-semibold text-sm uppercase tracking-widest mb-2">
          Impact Dashboard
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-medium text-indigo">
          Transparency, in real numbers
        </h1>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <DashboardStat label="Total donations (₹)" value="24.0L" change="+12.4%" icon={IndianRupee} accent="marigold" />
        <DashboardStat label="Active volunteers" value="620" change="+8.1%" icon={Users} accent="sage" />
        <DashboardStat label="Live campaigns" value="6" icon={Megaphone} accent="indigo" />
        <DashboardStat label="Avg. monthly growth" value="14.8%" change="↑" icon={TrendingUp} accent="sage" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <LineChartCard title="Monthly donations (₹)" data={monthlyDonations} dataKey="amount" color="#F2A53C" valuePrefix="₹" />
        </div>
        <ActivityFeed activity={recentActivity} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LineChartCard title="Volunteer hours logged" data={volunteerActivity} dataKey="hours" color="#7BA88A" />
        </div>
        <PieChartCard />
      </div>
    </div>
  );
}
