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
  { label: "Courses", icon: BookOpen },
  { label: "Activity", icon: Activity },
  { label: "Schedule", icon: Calendar },
  { label: "Settings", icon: Settings },
];

export default function BottomNav() {
  const [active, setActive] = useState("Dashboard");

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-around border-t border-white/[0.07] bg-surface-1/80 px-2 py-2 backdrop-blur-lg md:hidden">
      {NAV.map(({ label, icon: Icon }) => {
        const isActive = active === label;
        return (
          <button
            key={label}
            onClick={() => setActive(label)}
            className={`relative flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[10px] font-medium transition-colors ${
              isActive ? "text-text-hi" : "text-text-low"
            }`}
            aria-label={label}
          >
            {isActive && (
              <motion.span
                layoutId="bottomnav-highlight"
                className="absolute inset-0 rounded-xl bg-accent-solid/[0.16]"
                transition={spring}
              />
            )}
            <Icon className="relative h-5 w-5" strokeWidth={1.75} aria-hidden />
          </button>
        );
      })}
    </nav>
  );
}
