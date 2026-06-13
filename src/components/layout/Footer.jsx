import { Link } from "react-router-dom";
import { Feather, Globe, Send, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-indigo text-paper/80 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-marigold text-indigo">
              <Feather size={16} strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-semibold text-paper">
              NayePankh
            </span>
          </div>
          <p className="text-sm leading-relaxed text-paper/60 max-w-xs">
            New wings for old struggles — education, health and dignity,
            community by community.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-marigold-light mb-4 tracking-wide uppercase">
            Explore
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/campaigns" className="hover:text-marigold-light transition-colors">Campaigns</Link></li>
            <li><Link to="/volunteer" className="hover:text-marigold-light transition-colors">Volunteer</Link></li>
            <li><Link to="/dashboard" className="hover:text-marigold-light transition-colors">Impact Dashboard</Link></li>
            <li><Link to="/about" className="hover:text-marigold-light transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-marigold-light mb-4 tracking-wide uppercase">
            Get Involved
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/donate" className="hover:text-marigold-light transition-colors">Donate</Link></li>
            <li><Link to="/volunteer" className="hover:text-marigold-light transition-colors">Become a Volunteer</Link></li>
            <li><Link to="/contact" className="hover:text-marigold-light transition-colors">Partner With Us</Link></li>
            <li><Link to="/contact" className="hover:text-marigold-light transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-marigold-light mb-4 tracking-wide uppercase">
            Stay Connected
          </h4>
          <div className="flex gap-3 mb-4">
            {[Globe, MessageCircle, Send, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-paper/20 hover:border-marigold-light hover:text-marigold-light transition-colors"
                aria-label="Social link"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
          <p className="text-xs text-paper/50">
            Lucknow, Uttar Pradesh, India
          </p>
        </div>
      </div>

      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/40">
        © {new Date().getFullYear()} NayePankh Foundation. All rights reserved.
      </div>
    </footer>
  );
}
