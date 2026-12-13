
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

const SCREEN_WIDTH = Dimensions.get("window").width;
const GAP = 13;
const COLUMNS = 2;

const ITEM_WIDTH =
  (SCREEN_WIDTH - 32 - GAP) / COLUMNS;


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

        {/* Glass information panel */}
        <BlurView
          intensity={35}
          tint="dark"
          style={styles.cardGlass}
        >
          <View style={styles.cardInfo}>
            <Text style={styles.wallpaperTitle} numberOfLines={1}>
              {item.title}
            </Text>

            <View style={styles.cardBottom}>
              <View style={styles.priceGlass}>
                <Ionicons
                  name="logo-bitcoin"
                  size={17}
                  color="#FFD76A"
                />
                <Text style={styles.priceText}>
                  {item.coin}
                </Text>
              </View>

              <View style={styles.downloadIcon}>
                <Ionicons
                  name="arrow-down"
                  size={18}
                  color="#151515"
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
    <View style={styles.container}>

  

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
              color="#777"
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
    downloadCost={downloadCost }
    hasEnoughCoins={ hasEnoughCoins }
    remainingCoin={ remainingCoin }
    handleDownload={ handleDownload }


  />
    </View>
  );
}

// --------------------------------------------------
// Styles
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101014",
  },



  coinBalance: {
    color: "#FFE6A2",
    fontSize: 15,
    fontWeight: "800",
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 35,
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
    borderRadius: 23,
    overflow: "hidden",
    backgroundColor: "#25252B",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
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
    padding: 12,
  },

  wallpaperTitle: {
    color: "#FFF",
    fontSize: 13,
    fontWeight: "800",
  },

  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },

  priceGlass: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  priceText: {
    color: "#FFE5A1",
    fontSize: 12,
    fontWeight: "800",
  },

  downloadIcon: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#FFD66B",
    justifyContent: "center",
    alignItems: "center",
  },

  empty: {
    padding: 40,
    alignItems: "center",
    gap: 12,
  },

  emptyText: {
    color: "#AAA",
    fontSize: 14,
  },

});
