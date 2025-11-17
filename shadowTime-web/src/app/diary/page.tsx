"use client";

import dynamic from "next/dynamic";
import { DiaryBoard } from "../../features/diary-board/DiaryBoard";

const DiaryEditor = dynamic(
  () => import("../../features/diary-editor/DiaryEditor").then((mod) => mod.DiaryEditor),
  { ssr: false }
);

export default function DiaryPage() {
  return (
    <main className="grid min-h-screen grid-cols-1 gap-8 bg-slate-950 px-8 py-10 lg:grid-cols-[2fr_1fr]">
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">记录 & 设计氛围</h2>
        <DiaryEditor />
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">卡片整理</h2>
        <DiaryBoard />
      </section>
    </main>
  );
}

