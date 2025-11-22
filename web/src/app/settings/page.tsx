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
 * @fileoverview 设置页面
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { MainLayout } from "../../components/layout/MainLayout";

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white">设置</h1>
          <p className="text-white/60">同步、隐私和个性化设置</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-xl">
          <div className="mb-4 text-6xl">⚙️</div>
          <h2 className="mb-2 text-2xl font-semibold text-white">设置功能</h2>
          <p className="mb-6 text-white/60">
            云同步、隐私管理、主题定制等功能正在开发中
          </p>
          <div className="flex justify-center gap-4">
            <button className="rounded-full border border-white/20 px-6 py-3 text-white transition hover:bg-white/10">
              同步设置
            </button>
            <button className="rounded-full border border-white/20 px-6 py-3 text-white transition hover:bg-white/10">
              隐私设置
            </button>
            <button className="rounded-full bg-brand-light px-6 py-3 font-semibold text-slate-900 transition hover:bg-brand-light/90">
              主题定制
            </button>
          </div>
        </div>

        {/* 功能预览 */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 text-3xl">☁️</div>
            <h3 className="mb-2 font-semibold text-white">云同步</h3>
            <p className="text-sm text-white/60">
              管理与移动端的数据同步
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 text-3xl">🔐</div>
            <h3 className="mb-2 font-semibold text-white">隐私安全</h3>
            <p className="text-sm text-white/60">
              数据加密、隐私保护设置
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 text-3xl">🎨</div>
            <h3 className="mb-2 font-semibold text-white">主题定制</h3>
            <p className="text-sm text-white/60">
              自定义颜色、字体等视觉元素
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
