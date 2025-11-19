/**
 * Copyright (c) 2025 甘智斌
 * 
 * Shadow-Time (流影时光) is licensed under Mulan PSL v2.
 * You can use this software according to the terms and conditions of the Mulan PSL v2.
 * You may obtain a copy of Mulan PSL v2 at:
 *         http://license.coscl.org.cn/MulanPSL2
 * 
 * THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
 * EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
 * MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
 * See the Mulan PSL v2 for more details.
 * 
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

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

