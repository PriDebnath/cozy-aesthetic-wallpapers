
import React from "react";

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";

import Animated from "react-native-reanimated";

import {
  Coins,
  PlusCircle,
  X,
} from "lucide-react-native";
import { SwipeDrawer } from "@/src/components/drawer/SwipeDrawer";
import { useAnimatedNumber } from "@/src/hooks/useAnimatedNumber";
import { useSwipeDrawer } from "@/src/hooks/useSwipeDrawer";
import { theme } from "@/src/theme";
import { useCoinRewards } from "../../hooks/useCoinRewards";


const AnimatedTextInput =
  Animated.createAnimatedComponent(TextInput);

const { colors, radius, spacing, font } = theme;

export default function CoinHeader() {
  const { coin, addCoins, adding } = useCoinRewards();

  const animatedProps = useAnimatedNumber(coin);

  const {
    visible,
    drawerWidth,
    translateX,
    backdropOpacity,
    open,
    close,
    gesture,
  } = useSwipeDrawer();

  const handleAddCoins = () => {
    if (addCoins(10)) {
      close();
    }
  };

  return (
    <>
      {/* Header */}
      <View style={styles.header}>
        <View />

        <Pressable
          onPress={open}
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
      <SwipeDrawer
        visible={visible}
        width={drawerWidth}
        translateX={translateX}
        backdropOpacity={backdropOpacity}
        gesture={gesture}
        onClose={close}
      >
        {/* Close button */}
        <Pressable
          style={styles.closeButton}
          onPress={close}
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

        {/* Add coins */}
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
      </SwipeDrawer>
    </>
  );
}

const styles = StyleSheet.create({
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
    backgroundColor: colors.brandSecondary,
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
