"use client";

import { EmotionTrend } from "../../features/ai-analytics/EmotionTrend";
import { KeywordCloud } from "../../features/ai-analytics/KeywordCloud";
import { AssociationGraph } from "../../features/ai-analytics/AssociationGraph";

export default function MemoryMapPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-8 py-12 space-y-10">
      <h2 className="text-3xl font-semibold">记忆图谱</h2>
      <section className="grid gap-6 lg:grid-cols-3">
        <EmotionTrend />
        <KeywordCloud />
        <AssociationGraph />
      </section>
    </main>
  );
}

