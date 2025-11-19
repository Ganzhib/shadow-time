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

import { useState } from "react";

type Card = {
  id: string;
  title: string;
  mood: string;
};

const MOCK_CARDS: Card[] = [
  { id: "1", title: "和朋友夜跑", mood: "excited" },
  { id: "2", title: "雨夜 coding", mood: "calm" },
];

export function DiaryBoard() {
  const [cards] = useState(MOCK_CARDS);

  return (
    <div className="space-y-3">
      {cards.map((card) => (
        <article
          key={card.id}
          className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
        >
          <h3 className="text-lg font-medium">{card.title}</h3>
          <p className="text-sm text-slate-300">情绪：{card.mood}</p>
        </article>
      ))}
    </div>
  );
}

