"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";

const ReactEcharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export function EmotionTrend() {
  const option = useMemo(
    () => ({
      title: { text: "情绪趋势", textStyle: { color: "#fff" } },
      xAxis: { type: "category", data: ["周一", "周二", "周三", "周四", "周五"] },
      yAxis: { type: "value" },
      series: [
        {
          data: [60, 40, 80, 50, 70],
          type: "line",
          smooth: true,
          areaStyle: {},
        },
      ],
      backgroundColor: "transparent",
      textStyle: { color: "#fff" },
    }),
    []
  );

  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-4 backdrop-blur">
      <ReactEcharts option={option} style={{ height: 300 }} />
    </div>
  );
}

