"use client";

import { motion } from "framer-motion";
import { tileItem, spring } from "@/lib/motion";

const CELLS = Array.from({ length: 45 }, (_, i) => (i * 7 + 3) % 5);

const levelBg = [
  "rgba(255,255,255,0.05)",
  "rgba(139,92,246,0.3)",
  "rgba(139,92,246,0.55)",
  "rgba(139,92,246,0.8)",
  "#8b5cf6",
];

export default function ActivityTile() {
  return (
    <motion.section
      variants={tileItem}
      whileHover={{ scale: 1.01, transition: spring }}
      className="group relative col-span-full overflow-hidden rounded-[22px] border border-white/[0.07] bg-surface-2 p-6 md:col-span-2"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[22px]"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.06), transparent 30%)" }}
      />
      <header className="relative mb-[18px] flex items-baseline justify-between">
        <h3 className="font-display text-[15px] font-semibold text-text-hi">
          Learning Activity
        </h3>
        <span className="text-xs text-text-low">Last 4 weeks</span>
      </header>
      <div className="relative grid grid-cols-[repeat(15,1fr)] gap-[5px]">
        {CELLS.map((level, i) => (
          <span
            key={i}
            className="aspect-square rounded-[3px]"
            style={{
              background: levelBg[level],
              boxShadow: level === 4 ? "0 0 8px rgba(139,92,246,0.6)" : undefined,
            }}
          />
        ))}
      </div>
    </motion.section>
  );
}
