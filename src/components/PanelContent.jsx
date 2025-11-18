// src/components/PanelContent.jsx

import React from "react";
import { NavLink } from "react-router-dom";

export default function PanelContent({ items, onClose }) {
  return (
    <>
      <div className="flex items-center justify-between px-4 py-4 border-b border-brand-700">
        <h2 className="text-lg font-semibold text-gray-100">Menu</h2>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="text-gray-200"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className="flex flex-col gap-5 px-6 py-6">
        {items.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onClose}
            className="text-accent hover:text-white transition text-lg font-medium"
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
