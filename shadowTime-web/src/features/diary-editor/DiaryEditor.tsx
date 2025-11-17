"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { useThemeTokens } from "../themes/useThemeTokens";

export function DiaryEditor() {
  const [value, setValue] = useState("");
  const { background, accent } = useThemeTokens();

  return (
    <motion.div
      className="rounded-3xl p-6 shadow-lg"
      style={{
        background,
        boxShadow: `0 0 40px ${accent}33`,
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <textarea
        className="h-80 w-full resize-none bg-transparent text-lg outline-none placeholder:text-white/60"
        placeholder="晚间氛围 · 写下今天的故事..."
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </motion.div>
  );
}

