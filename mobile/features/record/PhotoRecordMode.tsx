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
 * @fileoverview 图文组合模式 - 图片为主，文字为辅
 * @author 甘智斌
 * @created 2025
 */

import { useState, useEffect } from 'react';
import { View, StyleSheet, TextInput, Pressable, Image, ScrollView, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ThemedText } from '@/components/themed-text';
import { Colors, Typography, VisualElements, NeutralColors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { recordAPI, weatherAPI } from '@/services/api';

type PhotoFilter = '暖调' | '冷调' | '复古' | '清新';

type PhotoFile = {
  uri: string;
  name: string;
  type: string;
};

export function PhotoRecordMode() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [photos, setPhotos] = useState<PhotoFile[]>([]);
  const [caption, setCaption] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<PhotoFilter>('清新');
  const [location, setLocation] = useState('');
  const [weather, setWeather] = useState('');

  const filters: PhotoFilter[] = ['暖调', '冷调', '复古', '清新'];

  useEffect(() => {
    // 请求相机和相册权限
    (async () => {
      const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
      const { status: mediaStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (cameraStatus !== 'granted' || mediaStatus !== 'granted') {
        Alert.alert('需要权限', '请允许应用访问相机和相册以使用照片记录功能');
      }
    })();

    // todo获取天气信息
    (async () => {
      try {
        // const weatherData = await weatherAPI.getCurrent();
        const weatherData = {
          now: {
            temp: 25,
            text: '晴天',
          },
          location: {
            name: '北京',
          },
        }
        if (weatherData?.now) {
          setWeather(`${weatherData.now.temp}°C ${weatherData.now.text}`);
        }
        if (weatherData?.location?.name) {
          setLocation(weatherData.location.name);
        }
      } catch (error) {
        console.error('获取天气失败:', error);
      }
    })();
  }, []);

  const handleTakePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        const fileName = `photo_${Date.now()}.jpg`;
        setPhotos(prev => [
          ...prev,
          {
            uri: asset.uri,
            name: fileName,
            type: 'image/jpeg',
          },
        ]);
      }
    } catch (error) {
      console.error('拍照失败:', error);
      Alert.alert('错误', '无法打开相机');
    }
  };

  const handlePickPhoto = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets) {
        const newPhotos = result.assets.map(asset => ({
          uri: asset.uri,
          name: `photo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}.jpg`,
          type: 'image/jpeg',
        }));
        setPhotos(prev => [...prev, ...newPhotos]);
      }
    } catch (error) {
      console.error('选择照片失败:', error);
      Alert.alert('错误', '无法打开相册');
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (photos.length === 0) {
      Alert.alert('提示', '请至少添加一张照片');
      return;
    }

    try {
      await recordAPI.createPhoto(photos, {
        content: caption,
        mood: 'normal', // 可以从情绪选择器获取
        tags: selectedFilter !== '清新' ? [selectedFilter] : [],
      });

      Alert.alert('成功', '图文日记已保存', [
        {
          text: '确定',
          onPress: () => {
            // 重置状态
            setPhotos([]);
            setCaption('');
            setLocation('');
            setWeather('');
          },
        },
      ]);
    } catch (error) {
      console.error('保存图文日记失败:', error);
      Alert.alert('错误', '保存失败，请重试');
    }
  };

  return (
    <View style={styles.container}>
      {/* 图片区域 */}
      <View style={styles.section}>
        <ThemedText type="captionMedium" style={styles.sectionTitle}>
          添加照片
        </ThemedText>
        
        {photos.length === 0 ? (
          <View style={styles.photoPlaceholder}>
            <Pressable
              onPress={handleTakePhoto}
              style={[styles.photoButton, { backgroundColor: colors.primary }]}
            >
              <ThemedText style={styles.photoButtonIcon}>📷</ThemedText>
              <ThemedText style={styles.photoButtonText}>拍照</ThemedText>
            </Pressable>
            
            <Pressable
              onPress={handlePickPhoto}
              style={[styles.photoButton, { backgroundColor: colors.backgroundSecondary }]}
            >
              <ThemedText style={styles.photoButtonIcon}>🖼️</ThemedText>
              <ThemedText style={styles.photoButtonText}>相册</ThemedText>
            </Pressable>
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.photosContainer}
          >
            {photos.map((photo, index) => (
              <View key={index} style={styles.photoWrapper}>
                <Image
                  source={{ uri: photo.uri }}
                  style={styles.photo}
                />
                <Pressable
                  onPress={() => handleRemovePhoto(index)}
                  style={styles.removeButton}
                >
                  <ThemedText style={styles.removeButtonText}>×</ThemedText>
                </Pressable>
              </View>
            ))}
            {photos.length < 9 && (
              <Pressable
                onPress={handlePickPhoto}
                style={styles.addPhotoButton}
              >
                <ThemedText style={styles.addPhotoIcon}>+</ThemedText>
              </Pressable>
            )}
          </ScrollView>
        )}
      </View>

      {/* 滤镜选择 */}
      <View style={styles.section}>
        <ThemedText type="captionMedium" style={styles.sectionTitle}>
          选择滤镜
        </ThemedText>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContainer}
        >
          {filters.map(filter => {
            const isSelected = filter === selectedFilter;
            return (
              <Pressable
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                style={[
                  styles.filterButton,
                  isSelected && {
                    backgroundColor: colors.primary,
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.filterLabel,
                    isSelected && styles.filterLabelActive,
                  ]}
                >
                  {filter}
                </ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* 文字描述 */}
      <View style={styles.section}>
        <ThemedText type="captionMedium" style={styles.sectionTitle}>
          氛围描述（限100字）
        </ThemedText>
        <TextInput
          style={[
            styles.captionInput,
            {
              backgroundColor: colors.backgroundSecondary,
              color: colors.text,
            },
          ]}
          placeholder="夕阳把云朵染成橘子色，风里有桂花的香味..."
          placeholderTextColor={colors.textSecondary}
          multiline
          maxLength={100}
          value={caption}
          onChangeText={setCaption}
          textAlignVertical="top"
        />
        <ThemedText type="caption" style={styles.charCount}>
          {caption.length}/100
        </ThemedText>
      </View>

      {/* 位置和天气信息 */}
      <View style={styles.metaInfo}>
        <View style={styles.metaItem}>
          <ThemedText style={styles.metaIcon}>📍</ThemedText>
          <ThemedText type="caption">{location || '获取位置中...'}</ThemedText>
        </View>
        <View style={styles.metaItem}>
          <ThemedText style={styles.metaIcon}>🌤️</ThemedText>
          <ThemedText type="caption">{weather || '获取天气中...'}</ThemedText>
        </View>
      </View>

      {/* 保存按钮 */}
      <Pressable
        onPress={handleSave}
        style={[
          styles.saveButton,
          { backgroundColor: colors.primary },
        ]}
      >
        <ThemedText style={styles.saveButtonText}>完成</ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontWeight: '600',
  },
  photoPlaceholder: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
  },
  photoButton: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: VisualElements.borderRadius.card,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  photoButtonIcon: {
    fontSize: 48,
  },
  photoButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  photosContainer: {
    gap: 12,
  },
  photoWrapper: {
    position: 'relative',
    marginRight: 12,
  },
  photo: {
    width: 200,
    height: 200,
    borderRadius: VisualElements.borderRadius.card,
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  addPhotoButton: {
    width: 200,
    height: 200,
    borderRadius: VisualElements.borderRadius.card,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.light.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPhotoIcon: {
    fontSize: 48,
    color: NeutralColors.darkGray,
  },
  filtersContainer: {
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: VisualElements.borderRadius.button,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  filterLabelActive: {
    fontWeight: '600',
    color: NeutralColors.black,
  },
  captionInput: {
    minHeight: 100,
    borderRadius: VisualElements.borderRadius.card,
    padding: 16,
    fontSize: Typography.input.fontSize,
    lineHeight: Typography.input.lineHeight,
  },
  charCount: {
    textAlign: 'right',
  },
  metaInfo: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaIcon: {
    fontSize: 16,
  },
  saveButton: {
    paddingVertical: 12,
    borderRadius: VisualElements.borderRadius.button,
    alignItems: 'center',
    marginTop: 16,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: NeutralColors.black,
  },
});
