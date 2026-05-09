import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, useColorScheme, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Theme from '@/constants/Theme';
import { useTasks } from '@/context/TaskContext';
import { BlurView } from 'expo-blur';
import Constants from 'expo-constants';

export default function TaskDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Theme.Colors[colorScheme];
  const isDark = colorScheme === 'dark';

  const { tasks, updateTask } = useTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: colors.foreground }}>Task not found</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4">
          <Text style={{ color: colors.primary }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [time, setTime] = useState(task.time);

  const handleSave = useCallback(() => {
    updateTask({
      ...task,
      title,
      description,
      time,
    });
    router.back();
  }, [task, title, description, time, updateTask, router]);

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: 'transparent' }}
    >
      {/* Blurred Header */}
      <View style={[styles.header, { paddingTop: Constants.statusBarHeight }]}>
        <BlurView 
            intensity={isDark ? 20 : 10} 
            tint={isDark ? "dark" : "light"} 
            style={StyleSheet.absoluteFill} 
        />
        <View className="flex-row items-center px-6 py-4 justify-between">
          <TouchableOpacity 
            onPress={() => router.back()}
            style={[styles.iconButton, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Ionicons name="chevron-back" size={24} color={colors.foreground} />
          </TouchableOpacity>
          <Text className="text-xl font-bold" style={{ color: colors.foreground }}>Edit Task</Text>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.primary, borderColor: colors.primary }]}
            onPress={handleSave}
          >
            <Ionicons name="checkmark" size={24} color={colors.primaryForeground} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-6 mt-4" showsVerticalScrollIndicator={false}>
        {/* Title Input */}
        <View className="mt-8">
          <Text className="text-sm mb-3 font-semibold uppercase tracking-widest" style={{ color: colors.mutedForeground }}>Task Title</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            className="text-3xl font-bold"
            style={{ color: colors.foreground }}
            placeholder="Title"
            placeholderTextColor={colors.mutedForeground}
            multiline
          />
        </View>

        {/* Time Input */}
        <View className="mt-10 flex-row items-center">
            <View 
                style={{ backgroundColor: colors.card, borderColor: colors.border }} 
                className="w-12 h-12 rounded-full items-center justify-center mr-4 border"
            >
                <Ionicons name="time-outline" size={22} color={colors.primary} />
            </View>
            <View className="flex-1">
                <Text className="text-sm font-semibold uppercase tracking-widest" style={{ color: colors.mutedForeground }}>Time</Text>
                <TextInput
                    value={time}
                    onChangeText={setTime}
                    className="text-lg font-medium"
                    style={{ color: colors.foreground }}
                    placeholder="Set time"
                    placeholderTextColor={colors.mutedForeground}
                />
            </View>
        </View>

        {/* Tags Section */}
        <View className="mt-10">
          <Text className="text-sm mb-4 font-semibold uppercase tracking-widest" style={{ color: colors.mutedForeground }}>Labels</Text>
          <View className="flex-row flex-wrap gap-3">
            {task.tags.map((tag, idx) => (
              <View 
                key={idx}
                style={{ backgroundColor: colors.card, borderColor: colors.border }}
                className="px-6 py-3 rounded-2xl border"
              >
                <Text className="font-semibold" style={{ color: colors.foreground }}>{tag}</Text>
              </View>
            ))}
            <TouchableOpacity 
                style={{ borderStyle: 'dashed', borderColor: colors.border }}
                className="px-6 py-3 rounded-2xl border flex-row items-center"
            >
                <Ionicons name="add" size={18} color={colors.mutedForeground} className="mr-2" />
                <Text style={{ color: colors.mutedForeground }}>Add Tag</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Description Input */}
        <View className="mt-10">
          <Text className="text-sm mb-4 font-semibold uppercase tracking-widest" style={{ color: colors.mutedForeground }}>Description</Text>
          <View 
            style={{ backgroundColor: colors.card, borderColor: colors.border }}
            className="p-6 rounded-[28px] border"
          >
            <TextInput
                value={description}
                onChangeText={setDescription}
                style={{ color: colors.foreground, fontSize: 18, lineHeight: 26 }}
                placeholder="What needs to be done?"
                placeholderTextColor={colors.mutedForeground}
                multiline
                textAlignVertical="top"
            />
          </View>
        </View>

        <View className="h-20" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    zIndex: 10,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  }
});
