import Theme from '@/constants/Theme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View, TextInput } from 'react-native';
import Data from '@/constants/Data';
import TaskCard from '@/components/TaskCard';
import Constants from 'expo-constants';
import { useTasks } from '@/context/TaskContext';

const index = () => {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Theme.Colors[colorScheme];
  const { tasks } = useTasks();

  return (
    <View className="flex-1" style={{ backgroundColor: 'transparent' }}>
      <View className="flex-1" style={{ paddingTop: Constants.statusBarHeight }}>
        <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View className="flex-row justify-between items-center py-4">
            <View className="flex-row items-center">
              <View
                style={[styles.dp, { borderColor: colors.border }]}
              >
                <Image
                  source={{ uri: Data.image }}
                  className="w-full h-full"
                />
              </View>
              <View className="ml-4">
                <Text style={{ color: colors.mutedForeground, lineHeight: 16, fontWeight: 400, fontSize: 14 }}>Hello</Text>
                <Text style={[styles.dpName, { color: colors.foreground }]}>{Data.name.split(" ")[0]}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.iconButton, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <Ionicons name="settings-outline" size={24} color={colors.foreground} />
            </TouchableOpacity>
          </View>

          {/* Title Section */}
          <View className="mt-6">
            <Text style={[styles.titleText, { color: colors.foreground }]}>
              Lets Make Today{"\n"}Productive
            </Text>
          </View>

          {/* Search Bar */}
          <View
            style={{ backgroundColor: colors.card, borderColor: colors.border }}
            className="flex-row items-center px-2 h-16 rounded-[28px] border mt-8"
          >
            <TextInput
              placeholder="Ask AI to plan your day..."
              placeholderTextColor={colors.mutedForeground}
              style={{ color: colors.foreground, fontSize: 16, flex: 1, marginLeft: 8, fontWeight: 400 }}
            />
            <TouchableOpacity
              className="w-12 h-12 rounded-full items-center justify-center"
              style={{ backgroundColor: colors.accent, borderWidth: 1, borderColor: colors.border }}
            >
              <Ionicons name="search-outline" size={20} color={colors.foreground} />
            </TouchableOpacity>
          </View>

          {/* Tasks List */}
          <View className="mt-4 pb-10">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} colors={colors} />
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  dp: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
  },
  dpName: {
    fontFamily: Theme.Typography.fontSans,
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 26,
    letterSpacing: 0,
  },
  iconButton: {
    borderWidth: 1,
    height: 40,
    width: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    fontFamily: Theme.Typography.fontSans,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.5,
  }
});