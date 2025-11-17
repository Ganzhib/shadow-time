"use client";

import { Timeline } from "../../features/diary-sync/Timeline";

export default function TimelinePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-8 py-12">
      <h2 className="text-3xl font-semibold mb-8">垂直时光轴</h2>
      <Timeline />
    </main>
  );
}

