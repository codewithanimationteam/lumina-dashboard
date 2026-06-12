"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { tileItem, spring } from "@/lib/motion";

function Chip({
  children,
  color,
}: {
  children: React.ReactNode;
  color: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-2.5 rounded-2xl border px-4 py-2.5"
      style={{
        background: `linear-gradient(140deg, ${color}33, ${color}14)`,
        borderColor: `${color}66`,
        boxShadow: `0 4px 20px -8px ${color}80`,
      }}
    >
      {children}
    </span>
  );
}

export default function HeroTile({
  name,
  streak,
}: {
  name: string;
  streak: number;
}) {
  return (
    <motion.section
      variants={tileItem}
      whileHover={{ scale: 1.01, transition: spring }}
      className="group relative col-span-full overflow-hidden rounded-[22px] border border-white/[0.07] bg-surface-2 p-8"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[22px]"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.06), transparent 30%)" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-20 h-[300px] w-[420px]"
        style={{ background: "radial-gradient(closest-side, rgba(124,58,237,0.28), transparent 70%)" }}
      />

      <p className="relative bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-xs font-semibold uppercase tracking-[0.08em] text-transparent">
        Your dashboard
      </p>
      <h1 className="relative mt-2.5 font-display text-[34px] font-semibold leading-[40px] tracking-tight text-text-hi">
        Welcome back, {name}.
      </h1>
      <p className="relative mt-2.5 max-w-[460px] text-[15px] text-text-mid">
        You&apos;ve completed 3 lessons this week. Keep your streak alive and
        finish strong today.
      </p>

      <div className="relative mt-6 flex flex-wrap gap-3.5">
        <Chip color="#f97316">
          <Flame className="h-4 w-4 text-orange-400" strokeWidth={2} aria-hidden />
          <b className="font-display text-[15px] text-orange-200">{streak}</b>
          <span className="text-xs text-orange-200/70">day streak</span>
        </Chip>
        <Chip color="#7c3aed">
          <b className="font-display text-[15px] text-violet-200">68%</b>
          <span className="text-xs text-violet-200/70">avg. progress</span>
        </Chip>
        <Chip color="#22d3ee">
          <b className="font-display text-[15px] text-cyan-200">4</b>
          <span className="text-xs text-cyan-200/70">active courses</span>
        </Chip>
      </div>
    </motion.section>
  );
}
