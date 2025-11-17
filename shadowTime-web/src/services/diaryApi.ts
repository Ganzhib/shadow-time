const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

type Diary = {
  id: string;
  title: string;
  mood?: string;
  createdAt?: string;
};

export async function fetchDiaries(): Promise<Diary[]> {
  const res = await fetch(`${API_BASE}/diaries`);
  if (!res.ok) throw new Error('Failed to fetch diaries');
  const data = await res.json();
  return data.items ?? [];
}

