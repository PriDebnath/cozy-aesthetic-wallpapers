
import React from "react";

import {
  Modal,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import { BlurView } from "expo-blur";

import Animated, {
    SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";

import {
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";

import { SafeAreaView } from "react-native-safe-area-context";

import { useSwipeDrawer } from "../../hooks/useSwipeDrawer";
import { theme } from "../../theme";

const { colors, radius, shadow } = theme;

interface SwipeDrawerProps {
  visible: boolean;
  width: number;
  translateX: SharedValue<number>;
  backdropOpacity: SharedValue<number>;
  gesture: ReturnType<typeof import("react-native-gesture-handler").Gesture.Pan>;
  onClose: () => void;
  children: React.ReactNode;
}

export function SwipeDrawer({
  visible,
  width,
  translateX,
  backdropOpacity,
  gesture,
  onClose,
  children,
}: SwipeDrawerProps) {
  const panelStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaView style={styles.overlay}>
          <Animated.View
            pointerEvents="none"
            style={[StyleSheet.absoluteFill, backdropStyle]}
          >
            <BlurView
              intensity={35}
              tint="dark"
              experimentalBlurMethod="dimezisBlurView"
              style={StyleSheet.absoluteFill}
            />

            <View style={styles.backdropTint} />
          </Animated.View>

          <Pressable
            style={styles.backdropPress}
            onPress={onClose}
          />

          <GestureDetector gesture={gesture}>
            <Animated.View
              style={[
                styles.drawer,
                { width },
                panelStyle,
              ]}
            >
              {children}
            </Animated.View>
          </GestureDetector>
        </SafeAreaView>
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
  },

  backdropTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(51,35,42,0.55)",
  },

  backdropPress: {
    ...StyleSheet.absoluteFillObject,
  },

  drawer: {
    height: "100%",
    alignItems: "center",
    padding: theme.spacing.xl,
    paddingTop: theme.spacing.xxl,
    backgroundColor: colors.surfaceSecondary,
    borderTopLeftRadius: radius.lg + 8,
    borderBottomLeftRadius: radius.lg + 8,
    borderLeftWidth: 1,
    borderColor: colors.border,
    ...shadow.lifted,
  },
});
