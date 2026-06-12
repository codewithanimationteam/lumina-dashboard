"use client";

import { motion } from "framer-motion";
import type { Course } from "@/lib/types";
import { getCourseTheme } from "@/lib/courseTheme";
import { tileItem, spring } from "@/lib/motion";
import DynamicIcon from "./DynamicIcon";
import ProgressBar from "./ProgressBar";

export default function CourseCard({ course }: { course: Course }) {
  const theme = getCourseTheme(course.icon_name);

  return (
    <motion.article
      variants={tileItem}
      whileHover={{ scale: 1.02, transition: spring }}
      className="group relative flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-surface-2 p-6"
      style={
        {
          "--c1": theme.from,
          "--c2": theme.to,
          backgroundImage: `linear-gradient(155deg, ${theme.from}1f, transparent 55%)`,
        } as React.CSSProperties
      }
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[22px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.06), transparent 30%)",
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(200px circle at 85% -10%, ${theme.from}38, transparent 60%)`,
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: `0 0 0 1px ${theme.from}4d, 0 18px 50px -20px ${theme.from}99` }}
      />

      <div className="relative mb-5 flex items-center justify-between">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-[13px] border text-white"
          style={{
            background: `linear-gradient(140deg, ${theme.from}4d, ${theme.to}24)`,
            borderColor: `${theme.from}59`,
            boxShadow: `0 4px 18px -6px ${theme.from}80`,
          }}
        >
          <DynamicIcon name={course.icon_name} className="h-[19px] w-[19px]" />
        </span>
        <span
          className="rounded-md border px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider"
          style={{
            color: `color-mix(in srgb, ${theme.to} 45%, white)`,
            background: `${theme.from}24`,
            borderColor: `${theme.from}47`,
          }}
        >
          {theme.category}
        </span>
      </div>

      <h3 className="relative font-display text-[17px] font-semibold leading-tight text-text-hi">
        {course.title}
      </h3>

      <div className="relative mt-auto flex items-baseline justify-between pt-5">
        <span
          className="font-display text-2xl font-bold tracking-tight"
          style={{ color: `color-mix(in srgb, ${theme.to} 60%, white)` }}
        >
          {course.progress}%
        </span>
        <span className="text-xs text-text-mid">complete</span>
      </div>
      <ProgressBar value={course.progress} from={theme.from} to={theme.to} />
    </motion.article>
  );
}
