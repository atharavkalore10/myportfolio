"use client";

import { motion } from "framer-motion";

export default function FadeIn({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.8,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.8,
        y: -60,
      }}
      transition={{
        duration: 0.7,
      }}
      viewport={{
        once: false,
        amount: 0.3,
      }}
    >
      {children}
    </motion.div>
  );
}