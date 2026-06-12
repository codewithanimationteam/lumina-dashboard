import type { Variants } from "framer-motion";

export const spring = { type: "spring", stiffness: 300, damping: 20 } as const;

export const tileContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const tileItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: spring },
};
