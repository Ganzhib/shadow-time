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
 * @fileoverview 侧边栏导航组件
 * @author 甘智斌
 * @created 2025
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

type NavItem = {
  href: string;
  label: string;
  icon: string;
  description: string;
};

const navItems: NavItem[] = [
  {
    href: "/",
    label: "数据仪表板",
    icon: "📊",
    description: "情绪趋势和统计概览",
  },
  {
    href: "/diary",
    label: "日记管理",
    icon: "📝",
    description: "批量整理和编辑",
  },
  {
    href: "/timeline",
    label: "时间线分析",
    icon: "⏰",
    description: "时间分布和情绪波动",
  },
  {
    href: "/memory-map",
    label: "记忆图谱",
    icon: "🗺️",
    description: "关系网络和关键词",
  },
  {
    href: "/settings",
    label: "设置",
    icon: "⚙️",
    description: "同步和隐私管理",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-white/10 bg-slate-950/95 backdrop-blur-xl">
      {/* Logo */}
      <div className="border-b border-white/10 p-6">
        <h1 className="text-xl font-bold text-white">Shadow Time</h1>
        <p className="text-xs text-white/60">数据管理中心</p>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative block"
            >
              <motion.div
                className={`
                  group relative rounded-xl p-4 transition-all
                  ${isActive 
                    ? 'bg-brand-light/10 text-brand-light' 
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }
                `}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-brand-light"
                    layoutId="activeIndicator"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex-1">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs opacity-60">{item.description}</div>
                  </div>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light/20 text-xl">
            👤
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-white">用户名</div>
            <div className="text-xs text-white/60">最后同步: 刚刚</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
