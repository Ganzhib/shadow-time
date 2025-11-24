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
 * @fileoverview 日记日历视图组件
 * @author 甘智斌
 * @created 2025
 */

import { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Pressable, ActivityIndicator, Modal } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodCard } from '@/components/ui/mood-card';
import { diaryAPI } from '@/services';
import { Colors, VisualElements, MoodColors, type MoodType } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type DiaryCalendarProps = {
  moodFilter: string | null;
  sceneFilter: string | null;
};

type CalendarDay = {
  date: Date;
  day: number;
  hasDiary: boolean;
  diaryCount: number;
  mood?: string;
  diaries?: any[];
};

type MonthStats = {
  totalDays: number;
  recordedDays: number;
  moodDistribution: Record<string, number>;
  currentStreak: number;
};

export function DiaryCalendar({ moodFilter, sceneFilter }: DiaryCalendarProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarData, setCalendarData] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [expandedDiaryId, setExpandedDiaryId] = useState<string | null>(null);
  const [monthStats, setMonthStats] = useState<MonthStats>({
    totalDays: 0,
    recordedDays: 0,
    moodDistribution: {},
    currentStreak: 0,
  });

  useEffect(() => {
    loadCalendarData();
  }, [currentDate, moodFilter, sceneFilter]);

  const loadCalendarData = async () => {
    try {
      setLoading(true);
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1;
      
      const data = await diaryAPI.calendar(year, month);
      setCalendarData(data);
      
      // 计算月度统计
      calculateMonthStats(data);
    } catch (error) {
      console.error('加载日历数据失败:', error);
      setCalendarData({});
    } finally {
      setLoading(false);
    }
  };

  const calculateMonthStats = (data: Record<string, any[]>) => {
    const recordedDays = Object.keys(data).length;
    const moodDist: Record<string, number> = {};
    let streak = 0;
    
    // 统计情绪分布
    Object.values(data).forEach(diaries => {
      diaries.forEach(diary => {
        if (diary.mood) {
          moodDist[diary.mood] = (moodDist[diary.mood] || 0) + 1;
        }
      });
    });
    
    // 计算连续记录天数（简化版）
    const today = new Date();
    const dates = Object.keys(data).sort().reverse();
    for (const dateStr of dates) {
      const date = new Date(dateStr);
      const diffDays = Math.floor((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === streak) {
        streak++;
      } else {
        break;
      }
    }
    
    setMonthStats({
      totalDays: new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate(),
      recordedDays,
      moodDistribution: moodDist,
      currentStreak: streak,
    });
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: CalendarDay[] = [];

    // 填充月初空白
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push({
        date: new Date(year, month, i - startingDayOfWeek + 1),
        day: 0,
        hasDiary: false,
        diaryCount: 0,
      });
    }

    // 填充月份日期
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = new Date(year, month, day).toISOString().split('T')[0];
      const diaries = calendarData[dateStr] || [];
      
      days.push({
        date: new Date(year, month, day),
        day,
        hasDiary: diaries.length > 0,
        diaryCount: diaries.length,
        mood: diaries[0]?.mood,
        diaries,
      });
    }

    return days;
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const getMoodColor = (mood?: string): string => {
    if (!mood) return colors.backgroundSecondary;
    return MoodColors[mood as MoodType] || colors.backgroundSecondary;
  };

  const handleDayPress = (day: CalendarDay) => {
    if (day.hasDiary) {
      const dateStr = day.date.toISOString().split('T')[0];
      setSelectedDate(dateStr);
    }
  };

  const getSelectedDiaries = () => {
    if (!selectedDate) return [];
    return calendarData[selectedDate] || [];
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const days = getDaysInMonth(currentDate);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <ThemedText type="caption" style={styles.loadingText}>
          加载中...
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 月份导航 */}
      <View style={styles.header}>
        <Pressable onPress={() => navigateMonth('prev')}>
          <ThemedText style={styles.navButton}>‹</ThemedText>
        </Pressable>
        <ThemedText style={styles.monthTitle}>
          {currentDate.getFullYear()}年{currentDate.getMonth() + 1}月
        </ThemedText>
        <Pressable onPress={() => navigateMonth('next')}>
          <ThemedText style={styles.navButton}>›</ThemedText>
        </Pressable>
      </View>

      {/* 月度统计 */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <ThemedText type="caption" style={styles.statLabel}>记录天数</ThemedText>
          <ThemedText style={styles.statValue}>
            {monthStats.recordedDays}/{monthStats.totalDays}
          </ThemedText>
        </View>
        <View style={styles.statItem}>
          <ThemedText type="caption" style={styles.statLabel}>连续记录</ThemedText>
          <ThemedText style={styles.statValue}>{monthStats.currentStreak}天</ThemedText>
        </View>
        <View style={styles.statItem}>
          <ThemedText type="caption" style={styles.statLabel}>主要情绪</ThemedText>
          <View style={styles.moodDots}>
            {Object.entries(monthStats.moodDistribution)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 3)
              .map(([mood]) => (
                <View
                  key={mood}
                  style={[
                    styles.moodDot,
                    { backgroundColor: getMoodColor(mood) },
                  ]}
                />
              ))}
          </View>
        </View>
      </View>

      {/* 星期标题 */}
      <View style={styles.weekHeader}>
        {weekDays.map(day => (
          <View key={day} style={styles.weekDay}>
            <ThemedText type="caption" style={styles.weekDayText}>
              {day}
            </ThemedText>
          </View>
        ))}
      </View>

      {/* 日历网格 */}
      <ScrollView style={styles.calendarGrid}>
        <View style={styles.daysContainer}>
          {days.map((day, index) => (
            <Pressable
              key={index}
              style={[
                styles.dayCell,
                day.day === 0 && styles.emptyDay,
                day.hasDiary && {
                  backgroundColor: getMoodColor(day.mood),
                },
                isToday(day.date) && styles.todayCell,
              ]}
              disabled={day.day === 0}
              onPress={() => handleDayPress(day)}
            >
              {day.day > 0 && (
                <>
                  <ThemedText
                    style={[
                      styles.dayNumber,
                      day.hasDiary && styles.dayNumberActive,
                      isToday(day.date) && styles.todayNumber,
                    ]}
                  >
                    {day.day}
                  </ThemedText>
                  {day.diaryCount > 1 && (
                    <View style={styles.countBadge}>
                      <ThemedText style={styles.countText}>
                        {day.diaryCount}
                      </ThemedText>
                    </View>
                  )}
                </>
              )}
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* 日记详情模态框 */}
      <Modal
        visible={selectedDate !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedDate(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>
                {selectedDate && new Date(selectedDate).toLocaleDateString('zh-CN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </ThemedText>
              <Pressable onPress={() => setSelectedDate(null)}>
                <ThemedText style={styles.closeButton}>✕</ThemedText>
              </Pressable>
            </View>
            <ScrollView style={styles.modalScroll}>
              {getSelectedDiaries().map((diary) => {
                const isExpanded = expandedDiaryId === diary.id;
                return (
                  <Pressable
                    key={diary.id}
                    onPress={() => setExpandedDiaryId(isExpanded ? null : diary.id)}
                    style={styles.diaryCardWrapper}
                  >
                    <View style={[
                      styles.diaryCard,
                      { backgroundColor: getMoodColor(diary.mood) }
                    ]}>
                      {/* 标题和时间 */}
                      <View style={styles.diaryHeader}>
                        <ThemedText style={styles.diaryTitle}>{diary.title}</ThemedText>
                        <ThemedText type="caption" style={styles.diaryTime}>
                          {new Date(diary.createdAt).toLocaleTimeString('zh-CN', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </ThemedText>
                      </View>

                      {/* 内容 */}
                      <ThemedText
                        style={styles.diaryContent}
                        numberOfLines={isExpanded ? undefined : 2}
                      >
                        {diary.content || '暂无内容'}
                      </ThemedText>

                      {/* 展开/收起指示器 */}
                      {diary.content && diary.content.length > 50 && (
                        <View style={styles.expandIndicator}>
                          <ThemedText type="caption" style={styles.expandText}>
                            {isExpanded ? '收起 ▲' : '展开查看更多 ▼'}
                          </ThemedText>
                        </View>
                      )}

                      {/* 扩展信息（展开时显示） */}
                      {isExpanded && (
                        <View style={styles.diaryMeta}>
                          {diary.tags && diary.tags.length > 0 && (
                            <View style={styles.tagsContainer}>
                              {diary.tags.map((tag: string, index: number) => (
                                <View key={index} style={styles.tag}>
                                  <ThemedText type="caption" style={styles.tagText}>
                                    #{tag}
                                  </ThemedText>
                                </View>
                              ))}
                            </View>
                          )}
                          {diary.weather && (
                            <View style={styles.weatherInfo}>
                              <ThemedText type="caption" style={styles.weatherText}>
                                🌡️ {diary.weather.temperature}°C · {diary.weather.condition} · {diary.weather.location}
                              </ThemedText>
                            </View>
                          )}
                        </View>
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  navButton: {
    fontSize: 32,
    fontWeight: 'bold',
    paddingHorizontal: 16,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#F5F5F5',
    borderRadius: VisualElements.borderRadius.card,
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    fontSize: 11,
    opacity: 0.6,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  moodDots: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 2,
  },
  moodDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  weekHeader: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekDay: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  weekDayText: {
    fontWeight: '600',
  },
  calendarGrid: {
    flex: 1,
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: VisualElements.borderRadius.button,
    margin: 2,
    backgroundColor: '#F5F5F5',
  },
  emptyDay: {
    opacity: 0,
  },
  todayCell: {
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: '500',
  },
  dayNumberActive: {
    fontWeight: '600',
    color: '#000',
  },
  todayNumber: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  countBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#FF3B30',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  countText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFF',
  },
  loadingText: {
    marginTop: 16,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    maxHeight: '80%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 4,
  },
  modalScroll: {
    paddingBottom: 20,
  },
  diaryCardWrapper: {
    marginBottom: 12,
  },
  diaryCard: {
    borderRadius: VisualElements.borderRadius.card,
    padding: 16,
    ...VisualElements.shadow.card,
  },
  diaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  diaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    color: '#000',
  },
  diaryTime: {
    fontSize: 12,
    opacity: 0.6,
    marginLeft: 8,
  },
  diaryContent: {
    fontSize: 14,
    lineHeight: 22,
    color: '#000',
  },
  expandIndicator: {
    marginTop: 8,
    alignItems: 'center',
  },
  expandText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
  diaryMeta: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
    gap: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 11,
    color: '#000',
  },
  weatherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherText: {
    fontSize: 12,
    opacity: 0.7,
  },
});
