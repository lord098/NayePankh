import StatCard from "./StatCard";

export default function ImpactStats() {
  return (
    <section className="bg-paper border-b border-indigo/8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <StatCard value={18400} suffix="+" label="Lives directly impacted" accent="indigo" />
        <StatCard value={620} suffix="" label="Active volunteers" accent="sage" />
        <StatCard value={2.4} suffix="Cr" label="Funds raised (₹)" accent="marigold" />
        <StatCard value={31} suffix="" label="Villages reached" accent="indigo" />
      </div>
    </section>
  );
}
