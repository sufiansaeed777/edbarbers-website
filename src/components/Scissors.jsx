// src/components/Scissors.jsx
import { motion } from "framer-motion";

export default function Scissors() {
  return (
    <motion.svg
      width="60"
      height="60"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={{ rotate: [0, 25, -15, 0] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="8.6" y1="8.6" x2="19" y2="19" />
      <line x1="8.6" y1="15.4" x2="19" y2="5" />
    </motion.svg>
  );
}
