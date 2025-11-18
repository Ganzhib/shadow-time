import { nanoid } from 'nanoid';
import {
  AnalyticsSummary,
  DiaryEntry,
  DiaryInput,
  EmotionPoint,
  EmotionPreset,
  KeywordWeight
} from './types';
import { runDiaryAnalysis } from './analysisService';
import { listThemes } from './themeEngine';

export class InMemoryDiaryStore {
  private diaries: DiaryEntry[] = [];

  async create(input: DiaryInput): Promise<DiaryEntry> {
    const { analysis, theme } = await runDiaryAnalysis(input);
    const entry: DiaryEntry = {
      ...input,
      id: nanoid(8),
      createdAt: new Date().toISOString(),
      analysis,
      theme
    };
    this.diaries.unshift(entry);
    return entry;
  }

  list(): DiaryEntry[] {
    return this.diaries;
  }

  summarize(): AnalyticsSummary {
    const emotionDistribution = this.createEmotionDistribution();
    const trend = this.createTrend();
    const keywordCloud = this.buildKeywordCloud();
    const associations = this.buildAssociations();
    const popularThemes = this.selectPopularThemes();

    return {
      emotionDistribution,
      trend,
      keywordCloud,
      associations,
      popularThemes
    };
  }

  private createEmotionDistribution(): Record<EmotionPreset, number> {
    const template: Record<EmotionPreset, number> = {
      happy: 0,
      calm: 0,
      emo: 0,
      tired: 0,
      excited: 0
    };

    this.diaries.forEach((entry) => {
      template[entry.emotionHint] += 1;
    });

    return template;
  }

  private createTrend(): EmotionPoint[] {
    return [...this.diaries]
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
      .map((entry) => ({
        date: entry.timestamp,
        emotion: entry.emotionHint,
        intensity: entry.analysis.sentiment.score,
        sentimentScore: entry.analysis.sentiment.score
      }));
  }

  private buildKeywordCloud(): KeywordWeight[] {
    const map: Record<string, number> = {};
    this.diaries.forEach((entry) => {
      entry.analysis.keywords.forEach((word) => {
        map[word] = (map[word] ?? 0) + 1;
      });
    });

    return Object.entries(map)
      .map(([text, weight]) => ({ text, weight }))
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 12);
  }

  private buildAssociations() {
    const aggregator = {
      people: {} as Record<string, number>,
      places: {} as Record<string, number>,
      events: {} as Record<string, number>
    };

    this.diaries.forEach((entry) => {
      (Object.keys(aggregator) as Array<keyof typeof aggregator>).forEach((key) => {
        entry.analysis.entities[key].forEach((value) => {
          aggregator[key][value] = (aggregator[key][value] ?? 0) + 1;
        });
      });
    });

    return aggregator;
  }

  private selectPopularThemes() {
    const fallback = listThemes();
    if (!this.diaries.length) {
      return fallback.slice(0, 3);
    }

    const themeCount: Record<string, { count: number; theme: DiaryEntry['theme'] }> = {};

    this.diaries.forEach((entry) => {
      if (!themeCount[entry.theme.id]) {
        themeCount[entry.theme.id] = { count: 0, theme: entry.theme };
      }
      themeCount[entry.theme.id].count += 1;
    });

    return Object.values(themeCount)
      .sort((a, b) => b.count - a.count)
      .map(({ theme }) => theme)
      .slice(0, 3);
  }
}

