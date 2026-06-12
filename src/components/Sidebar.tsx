"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  Activity,
  Calendar,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { spring } from "@/lib/motion";

const NAV: { label: string; icon: LucideIcon }[] = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "My Courses", icon: BookOpen },
  { label: "Activity", icon: Activity },
  { label: "Schedule", icon: Calendar },
  { label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside className="sticky top-0 hidden h-dvh w-[70px] flex-shrink-0 flex-col gap-1 border-r border-white/[0.07] bg-gradient-to-b from-white/[0.02] to-transparent p-3.5 md:flex lg:w-[236px]">
      <div className="flex items-center gap-2.5 px-3 pb-5 pt-1.5">
        <span className="h-[26px] w-[26px] flex-shrink-0 rounded-lg bg-gradient-to-br from-accent-from to-accent-to shadow-[0_4px_16px_rgba(124,58,237,0.4)]" />
        <span className="hidden font-display text-base font-semibold lg:inline">
          Lumina
        </span>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV.map(({ label, icon: Icon }) => {
          const isActive = active === label;
          return (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={`relative flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                isActive ? "text-text-hi" : "text-text-mid hover:text-text-hi"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-highlight"
                  className="absolute inset-0 rounded-[10px] bg-accent-solid/[0.16] ring-1 ring-inset ring-accent-solid/30"
                  transition={spring}
                />
              )}
              <Icon
                className="relative h-[18px] w-[18px] flex-shrink-0"
                strokeWidth={1.75}
                aria-hidden
              />
              <span className="relative hidden lg:inline">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto hidden items-center gap-2.5 rounded-xl border border-white/[0.07] bg-surface-2 p-2.5 lg:flex">
        <span className="h-[30px] w-[30px] flex-shrink-0 rounded-full bg-gradient-to-br from-accent-from to-accent-to" />
        <div className="leading-tight">
          <b className="text-[13px] font-medium">Alex Rivera</b>
          <small className="block text-[11px] text-text-low">Pro learner</small>
        </div>
      </div>
    </aside>
  );
}
