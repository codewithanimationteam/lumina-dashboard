"use client";

import { motion } from "framer-motion";

export default function ProgressBar({
  value,
  from,
  to,
}: {
  value: number;
  from: string;
  to: string;
}) {
  return (
    <div
      className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.span
        className="block h-full origin-left rounded-full"
        style={{
          background: `linear-gradient(90deg, ${from}, ${to})`,
          boxShadow: `0 0 14px ${from}99`,
          width: `${value}%`,
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.35 }}
      />
    </div>
  );
}
