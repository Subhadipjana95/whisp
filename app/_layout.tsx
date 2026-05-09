import { Stack } from "expo-router";
import "../global.css";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar, useColorScheme, StyleSheet, View } from "react-native";
import { BlurView } from "expo-blur";
import Constants from "expo-constants";
import { TaskProvider } from "@/context/TaskContext";
import { LinearGradient } from "expo-linear-gradient";
import Theme from "@/constants/Theme";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Theme.Colors[isDark ? 'dark' : 'light'];

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TaskProvider>
        <SafeAreaProvider style={{ backgroundColor: colors.background }}>
          <StatusBar 
            barStyle={isDark ? "light-content" : "dark-content"} 
            translucent 
            backgroundColor="transparent" 
          />

          {/* SHARED background glow - stays static during navigation for maximum smoothness */}
          <View style={styles.glowContainer} pointerEvents="none">
            <LinearGradient
              colors={[colors.primary, 'transparent']}
              style={styles.glowCircle}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
            />
          </View>

          <Stack 
            screenOptions={{ 
              headerShown: false,
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: 'transparent' } // Let the shared background show through
            }} 
          />
          
          {/* Persistent blurred status bar background */}
          <BlurView
            intensity={isDark ? 20 : 10}
            tint={isDark ? "dark" : "light"}
            style={[
              StyleSheet.absoluteFillObject,
              { height: Constants.statusBarHeight, bottom: undefined, zIndex: 99 }
            ]}
          />
        </SafeAreaProvider>
      </TaskProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  glowContainer: {
    position: 'absolute',
    top: -250,
    left: -100,
    right: -100,
    height: 500,
    borderRadius: 500,
    alignItems: 'center',
    opacity: 0.8,
    overflow: 'hidden',
    zIndex: 0,
  },
  glowCircle: {
    width: '120%',
    height: '100%',
    borderRadius: 250,
  },
});
