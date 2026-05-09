import { StyleSheet, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Theme from '@/constants/Theme';
import { useColorScheme } from 'react-native';

const index = () => {

  const colorScheme = useColorScheme() ?? 'dark' as const;
  const colors = Theme[colorScheme];
  return (
    <SafeAreaView className={`flex-1 justify-center items-center`} style={{ backgroundColor: colors.background }}>
      <Text className={`text-3xl font-bold`} style={{ color: colors.primary }}>index</Text>
    </SafeAreaView>
  )
}

export default index

const styles = StyleSheet.create({})