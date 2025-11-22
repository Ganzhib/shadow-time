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
 * @fileoverview 情绪趋势图表
 * @author 甘智斌
 * @created 2025
 */

"use client";

import dynamic from "next/dynamic";
import { primaryColor } from "../../constants/theme";

const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export function EmotionTrendChart() {
  const option = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      borderColor: "rgba(255, 255, 255, 0.1)",
      textStyle: { color: "#fff" },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      top: "10%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
      axisLine: { lineStyle: { color: "#ffffff20" } },
      axisLabel: { color: "#ffffff60", fontSize: 12 },
    },
    yAxis: {
      type: "value",
      min: 0,
      max: 10,
      axisLine: { show: false },
      axisLabel: { color: "#ffffff60", fontSize: 12 },
      splitLine: { lineStyle: { color: "#ffffff10" } },
    },
    series: [
      {
        name: "情绪评分",
        data: [7.2, 6.8, 7.5, 8.1, 7.9, 8.3, 7.6],
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 8,
        lineStyle: { color: primaryColor, width: 3 },
        itemStyle: { color: primaryColor },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: `${primaryColor}40` },
              { offset: 1, color: `${primaryColor}00` },
            ],
          },
        },
      },
    ],
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">情绪趋势</h3>
          <p className="text-sm text-white/60">过去 7 天的情绪变化</p>
        </div>
        <select className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-white">
          <option>本周</option>
          <option>本月</option>
          <option>本年</option>
        </select>
      </div>
      <ReactECharts option={option} style={{ height: "300px" }} />
    </div>
  );
}
