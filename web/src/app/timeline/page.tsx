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
 * @fileoverview 时间线分析页面
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { MainLayout } from "../../components/layout/MainLayout";

export default function TimelinePage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white">时间线分析</h1>
          <p className="text-white/60">时间分布和情绪波动分析</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-xl">
          <div className="mb-4 text-6xl">⏰</div>
          <h2 className="mb-2 text-2xl font-semibold text-white">时间线分析功能</h2>
          <p className="mb-6 text-white/60">
            交互式时间轴、日历热力图、情绪曲线等功能正在开发中
          </p>
          <div className="flex justify-center gap-4">
            <button className="rounded-full border border-white/20 px-6 py-3 text-white transition hover:bg-white/10">
              时间轴视图
            </button>
            <button className="rounded-full border border-white/20 px-6 py-3 text-white transition hover:bg-white/10">
              日历视图
            </button>
            <button className="rounded-full bg-brand-light px-6 py-3 font-semibold text-slate-900 transition hover:bg-brand-light/90">
              情绪曲线
            </button>
          </div>
        </div>

        {/* 功能预览 */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 text-3xl">📅</div>
            <h3 className="mb-2 font-semibold text-white">日历热力图</h3>
            <p className="text-sm text-white/60">
              类似 GitHub 贡献图，显示每天的记录情况
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 text-3xl">📈</div>
            <h3 className="mb-2 font-semibold text-white">情绪波动</h3>
            <p className="text-sm text-white/60">
              查看情绪随时间的变化趋势
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 text-3xl">📍</div>
            <h3 className="mb-2 font-semibold text-white">地点足迹</h3>
            <p className="text-sm text-white/60">
              在地图上查看记录的地理位置
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
