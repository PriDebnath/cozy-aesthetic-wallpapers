
import { View, StyleSheet, Text } from "react-native";
import WallpaperGallery from "@/src/components/wallpaper-list/WallpaperGallery";
import CoinHeader from "@/src/components/CoinHeader";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom"]}
      testID="login-screen"
    >


      <CoinHeader/>
      <WallpaperGallery />
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },

  heading: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
});
