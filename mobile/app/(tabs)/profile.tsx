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
 * @fileoverview 我的 Tab - 个性化与数据化
 * @author 甘智斌
 * @created 2025
 */

import { useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { MoodStatistics } from '@/features/profile/MoodStatistics';
import { RecordFrequency } from '@/features/profile/RecordFrequency';
import { KeywordCloud } from '@/features/profile/KeywordCloud';
import { Colors, VisualElements, NeutralColors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { api } from '@/services';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      '确认登出',
      '确定要退出登录吗?',
      [
        {
          text: '取消',
          style: 'cancel',
        },
        {
          text: '确定',
          style: 'destructive',
          onPress: async () => {
            setLoggingOut(true);
            try {
              // Call logout API
              await api.auth.logout();
              
              // Navigate to login screen
              router.replace('/auth/login');
            } catch (error) {
              console.error('Logout failed:', error);
              // Even if API call fails, we still clear local auth and redirect
              router.replace('/auth/login');
            } finally {
              setLoggingOut(false);
            }
          },
        },
      ]
    );
  };

  const settingsItems = [
    { icon: '🔒', label: '隐私设置', action: () => console.log('隐私设置') },
    { icon: '☁️', label: '数据备份', action: () => console.log('数据备份') },
    { icon: '🎨', label: '主题切换', action: () => console.log('主题切换') },
    { icon: '🔤', label: '字体大小', action: () => console.log('字体大小') },
    { icon: '🚪', label: '退出登录', action: handleLogout, isDestructive: true },
  ];

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <ThemedView style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* 个人资料卡片 */}
          <Card style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <View style={styles.avatarContainer}>
                <ThemedText style={styles.avatarPlaceholder}>👤</ThemedText>
              </View>
              <View style={styles.profileInfo}>
                <ThemedText style={styles.nickname}>用户昵称</ThemedText>
                <ThemedText type="caption" style={styles.signature}>
                  记录每一个值得回味的瞬间
                </ThemedText>
              </View>
              <Pressable style={styles.editButton}>
                <ThemedText style={styles.editIcon}>✏️</ThemedText>
              </Pressable>
            </View>
          </Card>

          {/* 数据统计 */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>数据统计</ThemedText>

            {/* 情绪分布 */}
            <Card>
              <ThemedText style={styles.cardTitle}>情绪分布</ThemedText>
              <MoodStatistics />
            </Card>

            {/* 记录频率 */}
            <Card>
              <ThemedText style={styles.cardTitle}>记录频率</ThemedText>
              <RecordFrequency />
            </Card>

            {/* 关键词云 */}
            <Card>
              <ThemedText style={styles.cardTitle}>关键词云</ThemedText>
              <KeywordCloud />
            </Card>
          </View>

          {/* 设置 */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>设置</ThemedText>
            <Card style={styles.settingsCard}>
              {settingsItems.map((item, index) => (
                <Pressable
                  key={item.label}
                  onPress={item.action}
                  disabled={loggingOut}
                  style={[
                    styles.settingItem,
                    index < settingsItems.length - 1 && styles.settingItemBorder,
                  ]}
                >
                  <View style={styles.settingItemLeft}>
                    <ThemedText style={styles.settingIcon}>{item.icon}</ThemedText>
                    <ThemedText 
                      style={[
                        styles.settingLabel,
                        item.isDestructive && styles.settingLabelDestructive,
                      ]}
                    >
                      {item.label}
                    </ThemedText>
                  </View>
                  {loggingOut && item.label === '退出登录' ? (
                    <ActivityIndicator size="small" color="#EF4444" />
                  ) : (
                    <ThemedText style={styles.settingArrow}>›</ThemedText>
                  )}
                </Pressable>
              ))}
            </Card>
          </View>

          {/* 底部间距 */}
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </ThemedView>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    margin: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.light.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    fontSize: 32,
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  nickname: {
    fontSize: 18,
    fontWeight: '600',
  },
  signature: {
    fontSize: 13,
  },
  editButton: {
    padding: 8,
  },
  editIcon: {
    fontSize: 20,
  },
  section: {
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  settingsCard: {
    padding: 0,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  settingItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingIcon: {
    fontSize: 20,
  },
  settingLabel: {
    fontSize: 15,
  },
  settingLabelDestructive: {
    color: '#EF4444',
  },
  settingArrow: {
    fontSize: 24,
    color: NeutralColors.darkGray,
  },
  bottomSpacer: {
    height: 24,
  },
});
