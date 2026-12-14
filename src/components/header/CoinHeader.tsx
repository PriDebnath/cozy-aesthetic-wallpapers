
import { useEffect, useState } from "react";

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Modal,
  Pressable,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";

import { BlurView } from "expo-blur";

import Animated, {
  useSharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from "react-native-reanimated";

import {
  Coins,
  PlusCircle,
  X,
} from "lucide-react-native";

import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";

import { useCoinStore } from "../../store/coin.store";
import { theme } from "../../theme";
import { SafeAreaView } from "react-native-safe-area-context";

const AnimatedTextInput =
  Animated.createAnimatedComponent(TextInput);

const { colors, radius, spacing, font, shadow } = theme;

const DURATION = 350;
const DRAWER_WIDTH_RATIO = 0.88;
const CLOSE_THRESHOLD = 80;
const VELOCITY_THRESHOLD = 700;

export default function CoinHeader() {
  const coin = useCoinStore((state) => state.coin);
  const setCoin = useCoinStore((state) => state.setCoin);

  const { width } = useWindowDimensions();

  const drawerWidth = Math.min(
    width * DRAWER_WIDTH_RATIO,
    400
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [adding, setAdding] = useState(false);

  const translateX = useSharedValue(drawerWidth);
  const backdropOpacity = useSharedValue(0);

  const animatedCoin = useSharedValue(Number(coin) || 0);

  // Coin number animation
  useEffect(() => {
    animatedCoin.value = withTiming(Number(coin) || 0, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
  }, [coin, animatedCoin]);

  const animatedProps = useAnimatedProps(() => ({
    text: Math.round(animatedCoin.value).toString(),
    defaultValue: Math.round(animatedCoin.value).toString(),
  }));

  // Drawer animation
  const panelStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  // Backdrop animation
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  // Open drawer
  const openDrawer = () => {
    translateX.value = drawerWidth;
    backdropOpacity.value = 0;

    setModalVisible(true);

    requestAnimationFrame(() => {
      translateX.value = withTiming(0, {
        duration: DURATION,
        easing: Easing.out(Easing.cubic),
      });

      backdropOpacity.value = withTiming(1, {
        duration: DURATION,
      });
    });
  };

  // Close drawer
  const closeDrawer = () => {
    translateX.value = withTiming(
      drawerWidth,
      {
        duration: DURATION,
        easing: Easing.in(Easing.cubic),
      },
      (finished) => {
        if (finished) {
          runOnJS(setModalVisible)(false);
        }
      }
    );

    backdropOpacity.value = withTiming(0, {
      duration: DURATION,
    });
  };

  // Swipe right to close
  const panGesture = Gesture.Pan()
    .activeOffsetX(10)
    .failOffsetY([-15, 15])
    .onUpdate((event) => {
      // Only allow movement towards the right
      translateX.value = Math.max(0, event.translationX);
    })
    .onEnd((event) => {
      const shouldClose =
        event.translationX > CLOSE_THRESHOLD ||
        event.velocityX > VELOCITY_THRESHOLD;

      if (shouldClose) {
        runOnJS(closeDrawer)();
      } else {
        translateX.value = withTiming(0, {
          duration: 200,
          easing: Easing.out(Easing.cubic),
        });
      }
    });

  // Add coins
  const handleAddCoins = () => {
    if (adding) return;

    setAdding(true);

    setCoin((Number(coin) + 10).toString());

    setAdding(false);

    closeDrawer();
  };

  return (
    <>
      {/* Header */}
      <View style={styles.header}>
        <View />

        <Pressable
          onPress={openDrawer}
          style={({ pressed }) => [
            styles.coinBadge,
            pressed && styles.pressed,
          ]}
        >
          <Coins
            size={19}
            color={colors.brandTextColor}
            strokeWidth={2.2}
          />

          <AnimatedTextInput
            editable={false}
            underlineColorAndroid="transparent"
            animatedProps={animatedProps}
            style={styles.coinText}
          />

          <PlusCircle
            size={18}
            color={colors.brandTextColor}
            strokeWidth={2}
          />
        </Pressable>
      </View>

      {/* Coin Drawer */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={closeDrawer}
      >
        <GestureHandlerRootView style={{ flex: 1 }}>
          <SafeAreaView style={styles.overlay}>

            {/* Blurred backdrop */}
            <Animated.View
              pointerEvents="none"
              style={[
                StyleSheet.absoluteFill,
                backdropStyle,
              ]}
            >
              <BlurView
                intensity={35}
                tint="dark"
                experimentalBlurMethod="dimezisBlurView"
                style={StyleSheet.absoluteFill}
              />

              <View style={styles.backdropTint} />
            </Animated.View>

            {/* Outside click */}
            <Pressable
              style={styles.backdropPress}
              onPress={closeDrawer}
            />

            {/* Swipeable drawer */}
            <GestureDetector gesture={panGesture}>
              <Animated.View
                style={[
                  styles.drawer,
                  { width: drawerWidth },
                  panelStyle,
                ]}
              >
                {/* Close button */}
                <Pressable
                  style={styles.closeButton}
                  onPress={closeDrawer}
                >
                  <X
                    size={20}
                    color={colors.onSurfaceSecondary}
                  />
                </Pressable>

                {/* Reward icon */}
                <View style={styles.rewardIcon}>
                  <Coins
                    size={36}
                    color={colors.brand}
                    strokeWidth={2}
                  />
                </View>

                {/* Title */}
                <Text style={styles.modalTitle}>
                  Get more coins
                </Text>

                <Text style={styles.modalSubtitle}>
                  Add coins to your wallet and unlock
                  more beautiful wallpapers.
                </Text>

                {/* Reward box */}
                <View style={styles.rewardBox}>
                  <Text style={styles.rewardLabel}>
                    YOUR REWARD
                  </Text>

                  <View style={styles.rewardAmount}>
                    <Coins
                      size={24}
                      color={colors.brand}
                    />

                    <Text style={styles.rewardText}>
                      +10 Coins
                    </Text>
                  </View>
                </View>

                {/* Add coins button */}
                <Pressable
                  onPress={handleAddCoins}
                  disabled={adding}
                  style={({ pressed }) => [
                    styles.addButton,
                    pressed && styles.pressed,
                  ]}
                >
                  {adding ? (
                    <ActivityIndicator
                      color={colors.onBrandPrimary}
                    />
                  ) : (
                    <>
                      <PlusCircle
                        size={20}
                        color={colors.onBrandPrimary}
                      />

                      <Text style={styles.addButtonText}>
                        Add 10 Coins
                      </Text>
                    </>
                  )}
                </Pressable>

                {/* Balance */}
                <Text style={styles.balanceText}>
                  Current balance: {coin} coins
                </Text>
              </Animated.View>
            </GestureDetector>

          </SafeAreaView>
        </GestureHandlerRootView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  // Header
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.brandTertiary,
  },

  coinBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: theme.colors.brandSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },

  coinText: {
    color: colors.brandTextColor,
    fontSize: font.lg,
    fontWeight: "800",
    padding: 0,
    minWidth: 20,
    textAlign: "center",
    includeFontPadding: false,
  },

  // Modal overlay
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

  // Drawer
  drawer: {
    height: "100%",
    padding: spacing.xl,
    paddingTop: spacing.xxl,
    alignItems: "center",
    backgroundColor: colors.surfaceSecondary,
    borderTopLeftRadius: radius.lg + 8,
    borderBottomLeftRadius: radius.lg + 8,
    borderLeftWidth: 1,
    borderColor: colors.border,
    ...shadow.lifted,
  },

  // Close button
  closeButton: {
    position: "absolute",
    top: spacing.md,
    right: spacing.md,
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.surfaceTertiary,
    zIndex: 2,
  },

  // Reward icon
  rewardIcon: {
    width: 75,
    height: 75,
    borderRadius: radius.lg,
    backgroundColor: colors.brandTertiary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: spacing.xxl,
    marginBottom: spacing.lg,
  },

  modalTitle: {
    color: colors.onSurface,
    fontSize: font.xxl,
    fontWeight: "900",
  },

  modalSubtitle: {
    color: colors.muted,
    fontSize: font.sm,
    lineHeight: 20,
    textAlign: "center",
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },

  // Reward box
  rewardBox: {
    width: "100%",
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.brandTertiary,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
  },

  rewardLabel: {
    color: colors.onSurfaceTertiary,
    fontSize: font.sm - 2,
    fontWeight: "800",
    letterSpacing: 2,
  },

  rewardAmount: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.md,
  },

  rewardText: {
    color: colors.brandTextColor,
    fontSize: font.xxl,
    fontWeight: "900",
  },

  // Add button
  addButton: {
    width: "100%",
    marginTop: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.brandPrimary,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.sm,
  },

  addButtonText: {
    color: colors.onBrandPrimary,
    fontSize: font.base,
    fontWeight: "800",
  },

  balanceText: {
    color: colors.muted,
    fontSize: font.sm,
    marginTop: spacing.lg,
  },

  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },
});
