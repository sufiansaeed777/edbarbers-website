// ---------- BarberPoleAnimation.jsx ----------
import React from "react";
// if you placed the CSS in a separate file:
import "../styles/BarberPole.css";

export default function BarberPoleAnimation({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      /* w‑2 h‑6 on phones — bumps up on md+ */
      className={`barber-pole-bg w-2 h-6 md:w-3 md:h-8 rounded-sm border border-white shadow-inner overflow-hidden ${className}`}
    />
  );
}
