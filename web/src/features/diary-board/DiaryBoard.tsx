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

