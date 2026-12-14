
import { useState } from "react";
import {
  View,
  Image,
  Text,
  FlatList,
  StyleSheet,
  Dimensions,
  Alert,
} from "react-native";

import Animated, {
  FadeInDown,
} from "react-native-reanimated";

import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import * as MediaLibrary from "expo-media-library";

import {
  Wallpaper,
  wallpaperAssets,
} from "@/assets/script/wallpaperAssets";

import { useCoinStore } from "../../store/coin.store";
import { decryptWallpaper } from "../../utils/wallpaperCrypto";
import { ConfirmationModal } from "./ConfirmationModal";
import { BouncyButton } from "./BouncyButton";
import { theme} from "@/src/theme";
let { colors, radius, spacing, font, shadow ,} = theme

const SCREEN_WIDTH = Dimensions.get("window").width;
const GAP = spacing.md;
const COLUMNS = 2;

const ITEM_WIDTH =
  (SCREEN_WIDTH - spacing.xl * 2 - GAP) / COLUMNS;

// --------------------------------------------------
// Wallpaper Card
// --------------------------------------------------

function WallpaperCard({
  item,
  index,
  onDownload,
}: {
  item: Wallpaper;
  index: number;
  onDownload: (item: Wallpaper) => void;
}) {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 70)
        .springify()
        .damping(80)}
      style={styles.cardWrapper}
    >
      <BouncyButton
        style={styles.card}
        onPress={() => onDownload(item)}
      >
        <Image
          source={item.preview}
          style={styles.image}
          resizeMode="cover"
        />

        <LinearGradient
          colors={[
            "transparent",
            "rgba(0,0,0,0.12)",
            "rgba(0,0,0,0.85)",
          ]}
          locations={[0, 0.4, 1]}
          style={styles.imageGradient}
        />

        <BlurView
          intensity={35}
          tint="dark"
          style={styles.cardGlass}
        >
          <View style={styles.cardInfo}>
            <Text
              style={styles.wallpaperTitle}
              numberOfLines={1}
            >
              {item.title}
            </Text>

            <View style={styles.cardBottom}>
              <View style={styles.priceGlass}>
                <Ionicons
                  name="logo-bitcoin"
                  size={17}
                  color={colors.brand}
                />

                <Text style={styles.priceText}>
                  {item.coin}
                </Text>
              </View>

              <View style={styles.downloadIcon}>
                <Ionicons
                  name="arrow-down"
                  size={18}
                  color={colors.onBrandPrimary}
                />
              </View>
            </View>
          </View>
        </BlurView>
      </BouncyButton>
    </Animated.View>
  );
}

// --------------------------------------------------
// Main Gallery
// --------------------------------------------------

export const PAGE_GRADIENT = [
  // colors.brandTertiary,
    "transparent",

  colors.brandTertiary,
  colors.brandTertiary,
  // colors.surface,
] as const;

export default function WallpaperSection() {
  const { coin, setCoin } = useCoinStore();

  const [selectedWallpaper, setSelectedWallpaper] =
    useState<Wallpaper | null>(null);

  const [downloading, setDownloading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const wallpapers: Wallpaper[] = wallpaperAssets;

  const currentCoin = Number(coin) || 0;
  const downloadCost = selectedWallpaper?.coin ?? 0;
  const remainingCoin = currentCoin - downloadCost;
  const hasEnoughCoins = currentCoin >= downloadCost;

  const openConfirmation = (item: Wallpaper) => {
    setSelectedWallpaper(item);
    setModalVisible(true);
  };

  const closeConfirmation = () => {
    if (downloading) return;

    setModalVisible(false);
    setSelectedWallpaper(null);
  };

  const handleDownload = async () => {
    if (!selectedWallpaper || downloading) return;

    if (!hasEnoughCoins) {
      Alert.alert(
        "Insufficient Coins",
        "You don't have enough coins."
      );
      return;
    }

    try {
      setDownloading(true);

      const permission =
        await MediaLibrary.requestPermissionsAsync(true);

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow photo library access to save wallpapers."
        );
        return;
      }

      const decryptedPath = await decryptWallpaper(
        selectedWallpaper.original,
        selectedWallpaper.extension,
        selectedWallpaper.id
      );

      await MediaLibrary.saveToLibraryAsync(decryptedPath);

      // Deduct coins only after successful save
      setCoin(String(remainingCoin));

      setModalVisible(false);
      setSelectedWallpaper(null);

      Alert.alert(
        "Download Successful!",
        "Wallpaper has been saved to your gallery."
      );
    } catch (error) {
      console.error("Wallpaper download failed:", error);

      Alert.alert(
        "Download Failed",
        "Unable to download wallpaper. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
      
        <LinearGradient
          colors={PAGE_GRADIENT}
          locations={[0,0.8,1]}
          style={styles.container}
          pointerEvents="box-none"
        >
    {/* // <View style={styles.container}> */}

      <FlatList
        data={wallpapers}
        keyExtractor={(item) => item.id}
        numColumns={COLUMNS}
        contentContainerStyle={styles.content}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <WallpaperCard
            item={item}
            index={index}
            onDownload={openConfirmation}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="images-outline"
              size={42}
              color={colors.brandSecondary}
            />

            <Text style={styles.emptyText}>
              No wallpapers available.
            </Text>
          </View>
        }
      />

      <ConfirmationModal
        modalVisible={modalVisible}
        closeConfirmation={closeConfirmation}
        currentCoin={currentCoin}
        downloading={downloading}
        downloadCost={downloadCost}
        hasEnoughCoins={hasEnoughCoins}
        remainingCoin={remainingCoin}
        handleDownload={handleDownload}
      />


    {/* </View> */}
  
        </LinearGradient>


  );
}

// --------------------------------------------------
// Styles
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: colors.brandTertiary,
  },

  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxxl,
  },

  row: {
    gap: GAP,
    marginBottom: GAP,
  },

  cardWrapper: {
    width: ITEM_WIDTH,
  },

  card: {
    width: "100%",
    height: ITEM_WIDTH * 1.65,
    borderRadius: radius.xl,
    overflow: "hidden",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imageGradient: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },

  cardGlass: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    overflow: "hidden",
    borderTopWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },

  cardInfo: {
    padding: spacing.md,
  },

  wallpaperTitle: {
    color: colors.brandTextColor,
    fontSize: font.sm,
    fontWeight: "800",
  },

  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.md,
  },

  priceGlass: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: "rgba(255,255,255,0.16)",
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },

  priceText: {
    color: colors.brand,
    fontSize: font.xs,
    fontWeight: "800",
  },

  downloadIcon: {
    width: 35,
    height: 35,
    borderRadius: radius.pill,
    backgroundColor: colors.brand,
    justifyContent: "center",
    alignItems: "center",
  },

  empty: {
    padding: spacing.xxxl,
    alignItems: "center",
    gap: spacing.md,
  },

  emptyText: {
    color: colors.brandSecondary,
    fontSize: font.sm,
  },
});
