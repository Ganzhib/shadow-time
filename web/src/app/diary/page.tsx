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
 * @fileoverview 日记管理页面
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { MainLayout } from "../../components/layout/MainLayout";

export default function DiaryPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white">日记管理</h1>
          <p className="text-white/60">批量整理和编辑你的日记</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-xl">
          <div className="mb-4 text-6xl">📝</div>
          <h2 className="mb-2 text-2xl font-semibold text-white">日记管理功能</h2>
          <p className="mb-6 text-white/60">
            表格视图、批量操作、标签管理等功能正在开发中
          </p>
          <div className="flex justify-center gap-4">
            <button className="rounded-full border border-white/20 px-6 py-3 text-white transition hover:bg-white/10">
              表格视图
            </button>
            <button className="rounded-full border border-white/20 px-6 py-3 text-white transition hover:bg-white/10">
              卡片视图
            </button>
            <button className="rounded-full bg-brand-light px-6 py-3 font-semibold text-slate-900 transition hover:bg-brand-light/90">
              批量操作
            </button>
          </div>
        </div>

        {/* 功能预览 */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 text-3xl">📊</div>
            <h3 className="mb-2 font-semibold text-white">表格视图</h3>
            <p className="text-sm text-white/60">
              以表格形式查看所有日记，支持排序和筛选
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 text-3xl">🏷️</div>
            <h3 className="mb-2 font-semibold text-white">标签管理</h3>
            <p className="text-sm text-white/60">
              创建、编辑、删除标签，批量添加标签
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 text-3xl">📁</div>
            <h3 className="mb-2 font-semibold text-white">合集管理</h3>
            <p className="text-sm text-white/60">
              将日记整理到不同的合集中
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
