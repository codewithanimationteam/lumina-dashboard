"use client";

import { motion } from "framer-motion";
import type { Course } from "@/lib/types";
import { tileContainer } from "@/lib/motion";
import HeroTile from "./HeroTile";
import CourseCard from "./CourseCard";
import ActivityTile from "./ActivityTile";

export default function BentoGrid({ courses }: { courses: Course[] }) {
  return (
    <motion.div
      variants={tileContainer}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-4"
    >
      <HeroTile name="Alex" streak={12} />
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
      <ActivityTile />
    </motion.div>
  );
}
