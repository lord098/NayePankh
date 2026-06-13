import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { campaigns } from "../../utils/data";

const COLORS = ["#1B2A4A", "#F2A53C", "#7BA88A", "#2C4270", "#FBC97A", "#A8CBB4"];

export default function PieChartCard() {
  const data = campaigns.map((c) => ({ name: c.title, value: c.raised }));

  return (
    <div className="bg-white border border-indigo/8 rounded-2xl p-5 md:p-6">
      <h3 className="font-display text-base font-semibold text-indigo mb-4">Funds raised by campaign</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="45%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={2}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, ""]}
            contentStyle={{ borderRadius: 12, border: "1px solid rgba(27,42,74,0.1)", fontSize: 13 }}
          />
          <Legend
            verticalAlign="bottom"
            height={60}
            wrapperStyle={{ fontSize: 11, lineHeight: "1.6em" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
