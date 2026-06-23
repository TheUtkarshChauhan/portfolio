"use client";

import { motion } from "framer-motion";

export const Loader = ({ progress }: { progress: number }) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end bg-obsidian px-5 py-6 md:px-10 md:py-10"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
    >
      <div className="w-full">
        <div className="mb-4 flex items-end justify-between gap-4 font-mono text-xs uppercase tracking-widecode text-white/65">
          <span>THE IRON LOGIC</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-volt"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
};
