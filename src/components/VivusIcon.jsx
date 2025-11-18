// src/components/VivusIcon.jsx
import React, { useEffect, useRef } from "react";
import Vivus from "vivus";

export default function VivusIcon({ width = 64, height = 64 }) {
  const svgRef = useRef(null);

  useEffect(() => {
    new Vivus(
      svgRef.current,
      {
        type: "delayed",
        duration: 200,
        animTimingFunction: Vivus.EASE
      },
      () => {}
    );
  }, []);

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      {/* Example “scissors” shape */}
      <circle cx="30" cy="30" r="20" />
      <circle cx="30" cy="70" r="20" />
      <line x1="45" y1="45" x2="90" y2="90" />
      <line x1="45" y1="55" x2="90" y2="10" />
    </svg>
  );
}
