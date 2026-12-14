
import {
  Stack,
  usePathname,
  useRouter,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect } from "react";
import {
  LogBox,
  Platform,
  View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useIconFonts } from "@/src/hooks/use-icon-fonts";
import CategorySection from "@/src/feature/wallpaper/components/category/CategorySection";
import WallpaperSection from "@/src/feature/wallpaper/components/wallpaper-list/WallpaperSection";
import { LayoutListIcon, DicesIcon } from "lucide-react-native";


export const pages = [
  {
    label: "Category",
    icon: LayoutListIcon,
    component: () => <CategorySection />
  },
  {
    label: "Random",
    icon: DicesIcon,
    component: () => <WallpaperSection />
  },

];

LogBox.ignoreAllLogs(true);

// Keep native splash visible until fonts are loaded.
SplashScreen.preventAutoHideAsync();


export default function RootLayout() {
  const [loaded, error] = useIconFonts();

  if (!loaded && !error) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {Platform.OS === "web" && (
        <View
          nativeID="recaptcha-container"
          style={{
            width: 1,
            height: 1,
            position: "absolute",
            opacity: 0,
          }}
        />
      )}

      <SafeAreaProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: "#F9FAFB",
            },
          }}
        />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
