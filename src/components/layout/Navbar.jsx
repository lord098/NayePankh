import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Feather } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/campaigns", label: "Campaigns" },
  { to: "/volunteer", label: "Volunteer" },
  { to: "/dashboard", label: "Impact" },
  { to: "/admin", label: "Admin" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-md border-b border-indigo/10">
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo text-marigold-light transition-transform duration-300 group-hover:-translate-y-0.5">
            <Feather size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display text-xl font-semibold text-indigo tracking-tight">
            Naye<span className="text-marigold-dark">Pankh</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${
                  isActive ? "text-indigo" : "text-ink/60 hover:text-indigo"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/donate"
            className="font-display text-sm font-semibold px-5 py-2.5 rounded-full bg-marigold text-indigo hover:bg-marigold-dark hover:text-white transition-colors shadow-sm"
          >
            Donate Now
          </Link>
        </div>

        <button
          className="md:hidden text-indigo"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-indigo/10"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-medium ${isActive ? "text-indigo" : "text-ink/60"}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/donate"
                onClick={() => setOpen(false)}
                className="font-display text-sm font-semibold px-5 py-3 rounded-full bg-marigold text-indigo text-center"
              >
                Donate Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
