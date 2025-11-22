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
 */

import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodColors } from '@/constants/theme';
import type { MoodType } from './types';
import { createPulseAnimation, createRippleAnimation } from './animations';

type InteractiveCardProps = {
  mood: MoodType;
  title: string;
  description: string;
  onPress?: () => void;
  showPulse?: boolean;
  children?: React.ReactNode;
};

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  mood,
  title,
  description,
  onPress,
  showPulse = false,
  children,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rippleAnim = useRef(new Animated.Value(0)).current;
  const pressAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (showPulse) {
      const pulse = createPulseAnimation(pulseAnim);
      const ripple = createRippleAnimation(rippleAnim);
      pulse.start();
      ripple.start();
      return () => {
        pulse.stop();
        ripple.stop();
      };
    }
  }, [showPulse, pulseAnim, rippleAnim]);

  const handlePressIn = () => {
    Animated.spring(pressAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const moodColor = MoodColors[mood];
  const rippleScale = rippleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 2],
  });
  const rippleOpacity = rippleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 0],
  });

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={!onPress}>
      <Animated.View
        style={[
          styles.card,
          { backgroundColor: moodColor },
          {
            transform: [
              { scale: Animated.multiply(pulseAnim, pressAnim) },
            ],
          },
        ]}>
        {showPulse && (
          <Animated.View
            style={[
              styles.ripple,
              {
                backgroundColor: moodColor,
                opacity: rippleOpacity,
                transform: [{ scale: rippleScale }],
              },
            ]}
          />
        )}
        
        <View style={styles.content}>
          <ThemedText type="subtitle" style={styles.title}>
            {title}
          </ThemedText>
          <ThemedText style={styles.description}>{description}</ThemedText>
          {children}
        </View>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 24,
    minHeight: 180,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  ripple: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 100,
    height: 100,
    borderRadius: 50,
    marginLeft: -50,
    marginTop: -50,
  },
  content: {
    gap: 12,
    zIndex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  description: {
    fontSize: 16,
    color: 'rgba(15, 23, 42, 0.8)',
    lineHeight: 24,
  },
});
