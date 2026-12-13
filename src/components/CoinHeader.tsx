
import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from "react-native-reanimated";

import { useCoinStore } from "../store/coin.store";

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

import { TextInput } from "react-native";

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
  }, [coin]);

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
       <View>
           {/* <Text style={styles.headerSubtitle}>
            YOUR COLLECTION
          </Text>

          <Text style={styles.headerTitle}>
            Discover wallpapers
          </Text>*/}
        </View> 

        <Pressable
          onPress={() => setModalVisible(true)}
          style={({ pressed }) => [
            styles.coinBadge,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons
            name="logo-bitcoin"
            size={19}
            color="#FFD76A"
          />

          <AnimatedTextInput
            editable={false}
            underlineColorAndroid="transparent"
            animatedProps={animatedProps}
            style={styles.coinText}
          />

          <Ionicons
            name="add-circle"
            size={17}
            color="#FFD76A"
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
              <Ionicons
                name="close"
                size={22}
                color="#FFFFFF"
              />
            </Pressable>

            <View style={styles.rewardIcon}>
              <Ionicons
                name="logo-bitcoin"
                size={38}
                color="#FFD76A"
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
                <Ionicons
                  name="logo-bitcoin"
                  size={25}
                  color="#FFD76A"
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
                <ActivityIndicator color="#17120A" />
              ) : (
                <>
                  <Ionicons
                    name="add-circle-outline"
                    size={20}
                    color="#17120A"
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
    paddingHorizontal:8*2  ,
    // paddingTop: 18,
    // paddingBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerSubtitle: {
    color: "#B6A68B",
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "700",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 5,
  },

  coinBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 30,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    backgroundColor: "#292720",
  },

  coinText: {
    color: "#FFD76A",
    fontSize: 16,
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
    padding: 22,
    backgroundColor: "rgba(0,0,0,0.75)",
  },

  modalCard: {
    width: "100%",
    maxWidth: 360,
    padding: 25,
    borderRadius: 28,
    alignItems: "center",
    backgroundColor: "#25252D",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },

  closeButton: {
    position: "absolute",
    top: 15,
    right: 15,
    width: 35,
    height: 35,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
  },

  rewardIcon: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: "rgba(255,215,106,0.12)",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 20,
  },

  modalTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "900",
  },

  modalSubtitle: {
    color: "#B8B8C1",
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 25,
  },

  rewardBox: {
    width: "100%",
    padding: 18,
    borderRadius: 18,
    backgroundColor: "rgba(255,215,106,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,215,106,0.2)",
    alignItems: "center",
  },

  rewardLabel: {
    color: "#B6A68B",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
  },

  rewardAmount: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
  },

  rewardText: {
    color: "#FFD76A",
    fontSize: 25,
    fontWeight: "900",
  },

  addButton: {
    width: "100%",
    marginTop: 22,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: "#FFD76A",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
  },

  addButtonText: {
    color: "#17120A",
    fontSize: 15,
    fontWeight: "900",
  },

  balanceText: {
    color: "#A5A5AE",
    fontSize: 12,
    marginTop: 17,
  },

  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },
});
