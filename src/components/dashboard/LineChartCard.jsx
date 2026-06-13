import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function LineChartCard({ title, data, dataKey, color = "#1B2A4A", valuePrefix = "" }) {
  return (
    <div className="bg-white border border-indigo/8 rounded-2xl p-5 md:p-6">
      <h3 className="font-display text-base font-semibold text-indigo mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(27,42,74,0.06)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#2D2D2D99" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: "#2D2D2D99" }} axisLine={false} tickLine={false} width={50} />
          <Tooltip
            formatter={(value) => [`${valuePrefix}${value.toLocaleString("en-IN")}`, ""]}
            contentStyle={{ borderRadius: 12, border: "1px solid rgba(27,42,74,0.1)", fontSize: 13 }}
          />
          <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2.5} fill={`url(#grad-${dataKey})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
