"use client";

const keywords = [
  { text: "代码", weight: 24 },
  { text: "朋友", weight: 18 },
  { text: "旅行", weight: 20 },
  { text: "咖啡", weight: 16 },
  { text: "雨夜", weight: 14 },
];

export function KeywordCloud() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-4 backdrop-blur">
      <h3 className="text-lg font-semibold mb-4">关键词云</h3>
      <div className="flex flex-wrap gap-3">
        {keywords.map((keyword) => (
          <span
            key={keyword.text}
            className="rounded-full border border-white/10 px-4 py-2 text-white/90"
            style={{ fontSize: `${keyword.weight}px` }}
          >
            {keyword.text}
          </span>
        ))}
      </div>
    </div>
  );
}

