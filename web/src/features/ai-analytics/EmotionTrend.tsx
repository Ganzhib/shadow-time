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
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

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

  return <ReactEcharts option={option} style={{ height: 300 }} />;
}

