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
import { View, StyleSheet, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { diaryAPI } from '@/services/api';
import { Colors, VisualElements } from '@/constants/theme';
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
};

export function DiaryCalendar({ moodFilter, sceneFilter }: DiaryCalendarProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarData, setCalendarData] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);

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
    } catch (error) {
      console.error('加载日历数据失败:', error);
      setCalendarData({});
    } finally {
      setLoading(false);
    }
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
      });
    }

    return days;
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
                  backgroundColor: colors.primary + '20',
                  borderWidth: 1,
                  borderColor: colors.primary,
                },
              ]}
              disabled={day.day === 0}
            >
              {day.day > 0 && (
                <>
                  <ThemedText
                    style={[
                      styles.dayNumber,
                      day.hasDiary && styles.dayNumberActive,
                    ]}
                  >
                    {day.day}
                  </ThemedText>
                  {day.hasDiary && (
                    <View style={styles.indicator}>
                      <ThemedText style={styles.indicatorText}>
                        {day.diaryCount > 1 ? day.diaryCount : '•'}
                      </ThemedText>
                    </View>
                  )}
                </>
              )}
            </Pressable>
          ))}
        </View>
      </ScrollView>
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
  },
  emptyDay: {
    opacity: 0,
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: '500',
  },
  dayNumberActive: {
    fontWeight: '600',
  },
  indicator: {
    position: 'absolute',
    bottom: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicatorText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  loadingText: {
    marginTop: 16,
    textAlign: 'center',
  },
});
