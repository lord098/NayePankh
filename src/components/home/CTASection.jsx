import { Link } from "react-router-dom";
import { ArrowRight, HandHeart } from "lucide-react";

export default function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-28">
      <div className="relative bg-indigo rounded-3xl overflow-hidden px-8 py-14 md:px-16 md:py-20 text-center">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, #F2A53C 0, transparent 35%), radial-gradient(circle at 80% 70%, #7BA88A 0, transparent 35%)",
          }}
        />
        <div className="relative">
          <HandHeart className="mx-auto text-marigold-light mb-5" size={36} />
          <h2 className="font-display text-3xl md:text-4xl font-medium text-paper max-w-2xl mx-auto leading-tight">
            Ready to give a community its new wings?
          </h2>
          <p className="mt-4 text-paper/60 max-w-lg mx-auto">
            Whether it's ₹100 or 100 hours, every contribution moves a campaign closer to its goal.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 bg-marigold text-indigo font-display font-semibold px-7 py-3.5 rounded-full hover:bg-marigold-light transition-colors"
            >
              Donate Now <ArrowRight size={18} />
            </Link>
            <Link
              to="/volunteer"
              className="inline-flex items-center gap-2 border border-paper/30 text-paper font-display font-semibold px-7 py-3.5 rounded-full hover:bg-paper/10 transition-colors"
            >
              Join as Volunteer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
