
import React from "react";

import {
  Modal,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import { BlurView } from "expo-blur";

import Animated, {
  type SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";

import {
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";

import { SafeAreaView } from "react-native-safe-area-context";

import type { DrawerGesture } from "../../hooks/useSwipeDrawer";
import { theme } from "../../theme";

const { colors, radius, shadow } = theme;

export type DrawerSide = "left" | "right";

interface SwipeDrawerProps {
  visible: boolean;
  width: number;
  side?: DrawerSide;
  translateX: SharedValue<number>;
  backdropOpacity: SharedValue<number>;
  gesture: DrawerGesture;
  onClose: () => void;
  children: React.ReactNode;
}

export function SwipeDrawer({
  visible,
  width,
  side = "right",
  translateX,
  backdropOpacity,
  gesture,
  onClose,
  children,
}: SwipeDrawerProps) {
  const isRight = side === "right";

  const panelStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value * (isRight ? 1 : -1) },
    ],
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
        <SafeAreaView
          style={[
            styles.overlay,
            {
              justifyContent: isRight ? "flex-end" : "flex-start",
            },
          ]}
        >
          {/* Backdrop */}
          <Animated.View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFillObject,
              backdropStyle,
            ]}
          >
            <BlurView
              intensity={35}
              tint="dark"
              experimentalBlurMethod="dimezisBlurView"
              style={StyleSheet.absoluteFillObject}
            />

            <View style={styles.backdropTint} />
          </Animated.View>

          {/* Outside click */}
          <Pressable
            style={styles.backdropPress}
            onPress={onClose}
          />

          {/* Drawer */}
          <GestureDetector gesture={gesture}>
            <Animated.View
              style={[
                styles.drawer,
                { width },
                isRight ? styles.rightDrawer : styles.leftDrawer,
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
    borderColor: colors.border,
    ...shadow.lifted,
  },

  rightDrawer: {
    borderTopLeftRadius: radius.lg + 8,
    borderBottomLeftRadius: radius.lg + 8,
    borderLeftWidth: 1,
  },

  leftDrawer: {
    borderTopRightRadius: radius.lg + 8,
    borderBottomRightRadius: radius.lg + 8,
    borderRightWidth: 1,
  },
});
