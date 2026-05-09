import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '@/constants/Theme';

import { useRouter } from 'expo-router';

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    time: string;
    description: string;
    icon: string;
    tags: string[];
    collaborators: string[];
  };
  colors: any;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, colors }) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => router.push({ pathname: '/task/[id]', params: { id: task.id } })}
      style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}
      className="p-6 rounded-[28px] border"
    >
      {/* Header */}
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center flex-1">
          <View 
            className="w-12 h-12 rounded-full items-center justify-center mr-4"
            style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: colors.border }}
          >
            <Ionicons name={task.icon as any} size={22} color={colors.foreground} />
          </View>
          <View className="flex-1">
            <Text className="text-lg font-semibold" style={{ color: colors.foreground }}>{task.title}</Text>
            <Text className="text-sm mt-0.5" style={{ color: colors.mutedForeground }}>{task.time}</Text>
          </View>
        </View>
      </View>

      {/* Description */}
      <View className="mb-6">
        <Text 
          className="text-lg leading-6" 
          style={{ color: colors.foreground, opacity: 0.9 }}
        >
          {task.description}
        </Text>
      </View>

      {/* Footer */}
      <View className="flex-row items-center justify-between">
        {/* Tags */}
        <View className="flex-row items-center space-x-2 gap-2">
          {task.tags.map((tag, index) => (
            <View 
              key={index}
              style={{ backgroundColor: tag === 'Work' ? 'rgba(0,184,122,0.2)' : 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: colors.border }} 
              className="px-4 py-2 rounded-full"
            >
              <Text className="text-xs font-semibold" style={{ color: tag === 'Work' ? colors.chart2 : colors.foreground }}>{tag}</Text>
            </View>
          ))}
        </View>

        {/* Avatar Stack */}
        <View className="flex-row">
          {task.collaborators.map((uri, index) => (
            <View 
              key={index} 
              className="w-10 h-10 rounded-full border-2 border-black -ml-3 overflow-hidden"
              style={{ backgroundColor: colors.card, borderColor: colors.background }}
            >
              <Image source={{ uri }} className="w-full h-full" />
            </View>
          ))}
          <View 
            className="w-10 h-10 rounded-full border-2 border-black -ml-3 items-center justify-center"
            style={{ backgroundColor: colors.primary, borderColor: colors.background }}
          >
            <Ionicons name="add" size={20} color={colors.primaryForeground} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  }
});

export default TaskCard;
