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

import { MainLayout } from "../components/layout/MainLayout";
import {
  DashboardStats,
  EmotionTrendChart,
  ActivityHeatmap,
  QuickActions,
  RecentDiaries,
  AIInsights,
} from "../features/dashboard";

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white">数据仪表板</h1>
          <p className="text-white/60">
            从移动端同步的数据，深度分析和洞察
          </p>
        </div>

        {/* Stats Overview */}
        <DashboardStats />

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          <EmotionTrendChart />
          <ActivityHeatmap />
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Bottom Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentDiaries />
          </div>
          <AIInsights />
        </div>
      </div>
    </MainLayout>
  );
}



