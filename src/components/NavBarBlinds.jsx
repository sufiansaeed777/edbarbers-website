import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import BarberPoleAnimation from "./BarberPoleAnimation";
import PanelContent from "./PanelContent";

export default function NavBarBlinds() {
  const [open, setOpen] = useState(false);

  // Blinds overlay now lets clicks pass through
  const Blinds = () => (
    <div className="absolute inset-0 flex pointer-events-none">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="flex-1 bg-brand-900"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{ delay: 0.05 * i, duration: 0.4, ease: "easeInOut" }}
        />
      ))}
    </div>
  );

  const menuItems = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/location", label: "Our Location" },
    { to: "/gallery", label: "Gallery" },
    { to: "/about", label: "About Us" },      // ← added here
  ];

  return (
    <>
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-brand-800 shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <BarberPoleAnimation />
            <h1 className="text-xl font-semibold whitespace-nowrap text-gray-100">
              Ed<span className="text-accent">’s</span>&nbsp;Barbers
            </h1>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-gray-200 focus:outline-none"
            aria-label="Open menu"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Desktop links */}
          <nav className="hidden md:flex gap-6">
            {menuItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className="text-accent hover:text-white transition"
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Backdrop */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 bg-black z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Slide-in panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            key="blind"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed top-0 right-0 h-full w-3/4 max-w-xs bg-brand-800 z-50 shadow-lg overflow-hidden flex flex-col"
          >
            <Blinds />
            {/* PanelContent should render the same menuItems */}
            <PanelContent onClose={() => setOpen(false)} items={menuItems} />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
