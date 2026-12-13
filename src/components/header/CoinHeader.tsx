
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Modal,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { BlurView } from "expo-blur";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from "react-native-reanimated";
import {
  Coins,
  PlusCircle,
  X,
} from "lucide-react-native";

import { useCoinStore } from "../../store/coin.store";
import { theme } from "../../theme";

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const { colors, radius, spacing, font, shadow } = theme;

export default function CoinHeader() {
  const coin = useCoinStore((state) => state.coin);
  const setCoin = useCoinStore((state) => state.setCoin);

  const [modalVisible, setModalVisible] = useState(false);
  const [adding, setAdding] = useState(false);

  const animatedCoin = useSharedValue(Number(coin) || 0);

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

  const handleAddCoins = () => {
    if (adding) return;

    setAdding(true);
    setCoin((Number(coin) + 10).toString());
    setAdding(false);
    setModalVisible(false);
  };

  return (
    <>
      <View style={styles.header}>
        <View />

        <Pressable
          onPress={() => setModalVisible(true)}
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

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.backdrop}>
          <BlurView
            intensity={35}
            tint="dark"
            experimentalBlurMethod="dimezisBlurView"
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.modalCard}>
            <Pressable
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <X size={20} color={colors.onSurfaceSecondary} />
            </Pressable>

            <View style={styles.rewardIcon}>
              <Coins
                size={36}
                color={colors.brand}
                strokeWidth={2}
              />
            </View>

            <Text style={styles.modalTitle}>
              Get more coins
            </Text>

            <Text style={styles.modalSubtitle}>
              Add coins to your wallet and unlock
              more beautiful wallpapers.
            </Text>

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

            <Pressable
              onPress={handleAddCoins}
              disabled={adding}
              style={({ pressed }) => [
                styles.addButton,
                pressed && styles.pressed,
              ]}
            >
              {adding ? (
                <ActivityIndicator color={colors.onBrandPrimary} />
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

            <Text style={styles.balanceText}>
              Current balance: {coin} coins
            </Text>
          </View>
        </View>
      </Modal>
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
    // backgroundColor: theme.colors.brandSecondary,
    backgroundColor: colors.brandTertiary,

  },

  coinBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    // backgroundColor: colors.brandTertiary,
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

  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
    backgroundColor: "rgba(51,35,42,0.55)",
  },

  modalCard: {
    width: "100%",
    maxWidth: 360,
    padding: spacing.xl,
    borderRadius: radius.lg + 8,
    alignItems: "center",
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.lifted,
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
  },

  rewardIcon: {
    width: 75,
    height: 75,
    borderRadius: radius.lg,
    backgroundColor: colors.brandTertiary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: spacing.md,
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
