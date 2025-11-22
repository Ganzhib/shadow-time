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
 * @fileoverview 活跃度热力图
 * @author 甘智斌
 * @created 2025
 */

"use client";

import dynamic from "next/dynamic";
import { primaryColor } from "../../constants/theme";

const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export function ActivityHeatmap() {
  // 生成过去 12 周的数据
  const weeks = 12;
  const days = 7;
  const data: [number, number, number][] = [];

  for (let week = 0; week < weeks; week++) {
    for (let day = 0; day < days; day++) {
      const value = Math.floor(Math.random() * 5);
      data.push([week, day, value]);
    }
  }

  const option = {
    backgroundColor: "transparent",
    tooltip: {
      position: "top",
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      borderColor: "rgba(255, 255, 255, 0.1)",
      textStyle: { color: "#fff" },
      formatter: (params: any) => {
        return `${params.value[2]} 条记录`;
      },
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
      data: Array.from({ length: weeks }, (_, i) => `W${i + 1}`),
      splitArea: { show: false },
      axisLine: { lineStyle: { color: "#ffffff20" } },
      axisLabel: { color: "#ffffff60", fontSize: 10 },
    },
    yAxis: {
      type: "category",
      data: ["日", "一", "二", "三", "四", "五", "六"],
      splitArea: { show: false },
      axisLine: { lineStyle: { color: "#ffffff20" } },
      axisLabel: { color: "#ffffff60", fontSize: 12 },
    },
    visualMap: {
      min: 0,
      max: 4,
      show: false,
      inRange: {
        color: ["#ffffff10", `${primaryColor}40`, `${primaryColor}80`, primaryColor],
      },
    },
    series: [
      {
        type: "heatmap",
        data: data,
        itemStyle: {
          borderRadius: 4,
          borderWidth: 2,
          borderColor: "#0a0e27",
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: primaryColor,
          },
        },
      },
    ],
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">活跃度热力图</h3>
        <p className="text-sm text-white/60">过去 12 周的记录分布</p>
      </div>
      <ReactECharts option={option} style={{ height: "300px" }} />
    </div>
  );
}
