

import { BlurView } from "expo-blur";
import { useState } from "react";
import {
    View,
    Image,
    Text,
    FlatList,
    StyleSheet,
    Dimensions,
    Pressable,
    Modal,
    Alert,
    ActivityIndicator,
} from "react-native";

import Animated, {
    FadeInDown,
    FadeIn,
    ZoomIn,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from "react-native-reanimated";
import { BouncyButton } from "./BouncyButton";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

interface Props {
    modalVisible: boolean;
    closeConfirmation: () => void;

    downloading: boolean;
    currentCoin: number;
    downloadCost: number;
    remainingCoin: number;
    hasEnoughCoins: boolean;
    handleDownload: () => Promise<void>
}

export function ConfirmationModal(props: Props) {
    let {
        modalVisible,
        closeConfirmation,
        downloading,
        currentCoin,
        downloadCost,
        hasEnoughCoins,
        remainingCoin,
        handleDownload,
    } = props
    return (
        <Modal
            visible={modalVisible}
            transparent
            animationType="none"
            statusBarTranslucent
            onRequestClose={closeConfirmation}
        >
            <View style={styles.modalBackdrop}>
                <BlurView
                    intensity={65}
                    tint="dark"
                    style={StyleSheet.absoluteFill}
                />

                <Animated.View
                    entering={ZoomIn

                        .springify()
                        .damping(80)
                    }
                    style={styles.modalContainer}
                >
                    <BlurView
                        intensity={85}
                        tint="dark"
                        style={StyleSheet.absoluteFill}
                    />

                    <View style={styles.modalContent}>

                        <BouncyButton
                            style={styles.closeButton}
                            onPress={closeConfirmation}
                            disabled={downloading}
                        >
                            <Ionicons
                                name="close"
                                size={21}
                                color="#ccc"
                            />
                        </BouncyButton>

                        {/* Icon */}
                        <View style={styles.modalIcon}>
                            <LinearGradient
                                colors={["#FFE9A6", "#C99532"]}
                                style={styles.iconGradient}
                            >
                                <Ionicons
                                    name="cloud-download"
                                    size={29}
                                    color="#241A08"
                                />
                            </LinearGradient>
                        </View>

                        <Text style={styles.modalTitle}>
                            Ready to download?
                        </Text>

                        <Text style={styles.modalSubtitle}>
                            Unlock your favorite wallpaper with coins.
                        </Text>

                        {/* Balance calculation */}
                        <View style={styles.calculation}>

                            <View style={styles.coinRow}>
                                <Text style={styles.coinLabel}>
                                    Current balance
                                </Text>

                                <Text style={styles.coinAmount}>
                                    🪙 {currentCoin}
                                </Text>
                            </View>

                            <View style={styles.coinRow}>
                                <Text style={styles.coinLabel}>
                                    Download cost
                                </Text>

                                <Text style={styles.costAmount}>
                                    - 🪙 {downloadCost}
                                </Text>
                            </View>

                            <View style={styles.separator} />

                            <View style={styles.coinRow}>
                                <Text style={styles.remainingLabel}>
                                    Remaining balance
                                </Text>

                                <Text
                                    style={[
                                        styles.remainingAmount,
                                        !hasEnoughCoins && styles.errorAmount,
                                    ]}
                                >
                                    🪙 {hasEnoughCoins
                                        ? remainingCoin
                                        : currentCoin}
                                </Text>
                            </View>

                        </View>

                        {!hasEnoughCoins && (
                            <Text style={styles.errorText}>
                                Not enough coins. Watch an ad to earn more!
                            </Text>
                        )}


                        {/* Buttons */}
                        <View style={styles.actions}>
                            <Pressable
                                style={styles.cancelButton}
                                onPress={closeConfirmation}
                                disabled={downloading}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </Pressable>
                            {/* <BouncyButton
                  style={styles.cancelButton}
                  onPress={closeConfirmation}
                  disabled={downloading}
                >
                  <Text     style={styles.cancelText}
               > 
                    Cancel
               </Text>
                               </BouncyButton>
  */}
                            {/* <BouncyButton
                  style={[
                    styles.confirmButton,
                    (!hasEnoughCoins || downloading) &&
                      styles.disabledButton,
                  ]}
                  disabled={!hasEnoughCoins || downloading}
                  onPress={handleDownload}
                >
                  {downloading ? (
                    <ActivityIndicator color="#17120A" />
                  ) : (
                    <>
                      <Text style={styles.confirmText}>
                        Download
                      </Text>
                      <Ionicons
                        name="arrow-forward"
                        size={17}
                        color="#17120A"
                      />
                    </>
                  )}
                </BouncyButton> */}
                            <Pressable
                                style={[
                                    styles.confirmButton,
                                    (!hasEnoughCoins || downloading) && styles.disabledButton,
                                ]}
                                disabled={!hasEnoughCoins || downloading}
                                onPress={handleDownload}
                            >
                                {downloading ? (
                                    <ActivityIndicator color="#17120A" />
                                ) : (
                                    <>
                                        <Text style={styles.confirmText}>Download</Text>
                                        <Ionicons name="arrow-forward" size={17} color="#17120A" />
                                    </>
                                )}
                            </Pressable>
                        </View>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({


    // Modal
    modalBackdrop: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "rgba(0,0,0,0.55)",
    },

    modalContainer: {
        width: "100%",
        maxWidth: 390,
        borderRadius: 30,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.22)",
        backgroundColor: "rgba(35,35,42,0.65)",
    },

    modalContent: {
        padding: 24,
        alignItems: "center",
    },

    closeButton: {
        position: "absolute",
        top: 14,
        right: 14,
        width: 34,
        height: 34,
        borderRadius: 18,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(255,255,255,0.12)",
        zIndex: 2,
    },

    modalIcon: {
        width: 70,
        height: 70,
        borderRadius: 24,
        overflow: "hidden",
        marginTop: 15,
        marginBottom: 20,
    },

    iconGradient: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },

    modalTitle: {
        color: "#FFF",
        fontSize: 22,
        fontWeight: "900",
        textAlign: "center",
    },

    modalSubtitle: {
        color: "#B4B4BC",
        fontSize: 13,
        marginTop: 9,
        marginBottom: 25,
        textAlign: "center",
    },

    calculation: {
        width: "100%",
        borderRadius: 19,
        padding: 15,
        backgroundColor: "rgba(255,255,255,0.075)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
    },

    coinRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 11,
    },

    coinLabel: {
        color: "#B8B8C1",
        fontSize: 13,
    },

    coinAmount: {
        color: "#FFF",
        fontWeight: "800",
        fontSize: 14,
    },

    costAmount: {
        color: "#FF9999",
        fontSize: 14,
        fontWeight: "800",
    },

    separator: {
        height: 1,
        backgroundColor: "rgba(255,255,255,0.15)",
        marginVertical: 5,
    },

    remainingLabel: {
        color: "#FFF",
        fontWeight: "700",
        fontSize: 13,
    },

    remainingAmount: {
        color: "#FFD66B",
        fontWeight: "900",
        fontSize: 18,
    },

    errorAmount: {
        color: "#FF6666",
    },

    errorText: {
        color: "#FF9999",
        fontSize: 12,
        marginTop: 15,
        textAlign: "center",
    },

    actions: {
        flexDirection: "row",
        gap: 12,
        width: "100%",
        marginTop: 23,
    },

    cancelButton: {
        flex: 1,
        paddingVertical: 15,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(255,255,255,0.1)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.15)",
    },

    cancelText: {
        // color: "#FFF",
        fontSize: 13,
        fontWeight: "700",
    },

    confirmButton: {
        flex: 1.5,
        flexDirection: "row",
        gap: 8,
        paddingVertical: 15,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFD66B",
    },

    confirmText: {
        color: "#17120A",
        fontSize: 13,
        fontWeight: "900",
    },

    disabledButton: {
        backgroundColor: "#777",
    },
})