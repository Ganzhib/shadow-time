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
 * @fileoverview Register page - User registration
 * @author 甘智斌
 * @created 2025
 */

import { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, Link } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { api } from '@/services';

export default function RegisterScreen() {
  const router = useRouter();
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    nickname?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    general?: string;
  }>({});

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    // Nickname validation
    if (!nickname.trim()) {
      newErrors.nickname = '请输入用户名';
    } else if (nickname.trim().length < 2) {
      newErrors.nickname = '用户名至少需要2个字符';
    } else if (nickname.trim().length > 20) {
      newErrors.nickname = '用户名不能超过20个字符';
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = '请输入邮箱';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }

    // Password validation
    if (!password) {
      newErrors.password = '请输入密码';
    } else if (password.length < 6) {
      newErrors.password = '密码至少需要6个字符';
    }

    // Confirm password validation
    if (!confirmPassword) {
      newErrors.confirmPassword = '请确认密码';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    // Clear previous errors
    setErrors({});

    // Validate form
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Call register API
      await api.auth.register({
        email: email.trim(),
        password,
        nickname: nickname.trim(),
      });

      // Success - automatically logged in, navigate to main app
      router.replace('/(tabs)/record');
    } catch (error: any) {
      console.error('Registration failed:', error);
      
      // Handle different error types
      if (error.status === 400) {
        // Validation error from backend
        if (error.body?.details) {
          setErrors({ general: error.body.details });
        } else {
          setErrors({ general: error.message || '注册信息有误' });
        }
      } else if (error.status === 409) {
        // Email already exists
        setErrors({ email: '该邮箱已被注册' });
      } else if (error.code === 'NETWORK_ERROR') {
        setErrors({ general: '网络连接失败,请检查网络设置' });
      } else {
        setErrors({ general: error.message || '注册失败,请稍后重试' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <ThemedView style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <ThemedText style={styles.title}>创建账户</ThemedText>
              <ThemedText style={styles.subtitle}>开始记录你的时光</ThemedText>
            </View>

            {/* Form */}
            <View style={styles.form}>
              {/* Nickname Input */}
              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>用户名</ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    errors.nickname && styles.inputError,
                  ]}
                  placeholder="请输入用户名 (2-20个字符)"
                  placeholderTextColor={Colors.light.textSecondary}
                  value={nickname}
                  onChangeText={setNickname}
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                />
                {errors.nickname && (
                  <ThemedText style={styles.errorText}>{errors.nickname}</ThemedText>
                )}
              </View>

              {/* Email Input */}
              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>邮箱</ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    errors.email && styles.inputError,
                  ]}
                  placeholder="请输入邮箱"
                  placeholderTextColor={Colors.light.textSecondary}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                />
                {errors.email && (
                  <ThemedText style={styles.errorText}>{errors.email}</ThemedText>
                )}
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>密码</ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    errors.password && styles.inputError,
                  ]}
                  placeholder="请输入密码 (至少6个字符)"
                  placeholderTextColor={Colors.light.textSecondary}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                />
                {errors.password && (
                  <ThemedText style={styles.errorText}>{errors.password}</ThemedText>
                )}
              </View>

              {/* Confirm Password Input */}
              <View style={styles.inputGroup}>
                <ThemedText style={styles.label}>确认密码</ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    errors.confirmPassword && styles.inputError,
                  ]}
                  placeholder="请再次输入密码"
                  placeholderTextColor={Colors.light.textSecondary}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                />
                {errors.confirmPassword && (
                  <ThemedText style={styles.errorText}>{errors.confirmPassword}</ThemedText>
                )}
              </View>

              {/* General Error */}
              {errors.general && (
                <View style={styles.generalErrorContainer}>
                  <ThemedText style={styles.errorText}>{errors.general}</ThemedText>
                </View>
              )}

              {/* Register Button */}
              <Pressable
                style={[styles.registerButton, loading && styles.registerButtonDisabled]}
                onPress={handleRegister}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <ThemedText style={styles.registerButtonText}>注册</ThemedText>
                )}
              </Pressable>

              {/* Login Link */}
              <View style={styles.loginContainer}>
                <ThemedText style={styles.loginText}>已有账号? </ThemedText>
                <Link href="/auth/login" asChild>
                  <Pressable disabled={loading}>
                    <ThemedText style={styles.loginLink}>立即登录</ThemedText>
                  </Pressable>
                </Link>
              </View>
            </View>
          </ThemedView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: {
    marginBottom: 48,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: Colors.light.background,
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
  },
  generalErrorContainer: {
    padding: 12,
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
  },
  registerButton: {
    height: 48,
    backgroundColor: '#7B6EF6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  registerButtonDisabled: {
    opacity: 0.6,
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  loginText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  loginLink: {
    fontSize: 14,
    color: '#7B6EF6',
    fontWeight: '600',
  },
});
