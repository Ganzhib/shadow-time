"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen px-8 py-16 space-y-8">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-[0.25em] text-brand-light">Shadow Time</p>
        <h1 className="text-4xl font-semibold">跨端氛围日记 · Web 控制台</h1>
        <p className="text-slate-300 max-w-2xl">
          深度整理、可视化记忆图谱、沉浸式主题体验。请选择下方模块进入。
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          { href: "/diary", title: "日记编辑", desc: "富文本 + 场景皮肤 + 合集管理" },
          { href: "/timeline", title: "时光轴", desc: "垂直时间线与情绪分布一览" },
          { href: "/memory-map", title: "记忆图谱", desc: "情绪趋势 / 关键词云 / 关联图" },
        ].map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-brand-light hover:bg-white/10"
          >
            <h3 className="text-xl font-medium">{card.title}</h3>
            <p className="text-slate-300">{card.desc}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}

