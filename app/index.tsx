
import React, { useRef, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
  Pressable,
} from "react-native";

import PagerView from "react-native-pager-view";

import { SafeAreaView } from "react-native-safe-area-context";

// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   interpolate,
//   Extrapolation,
// } from "react-native-reanimated";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  type SharedValue,
} from "react-native-reanimated";
import {
  Trees,
  Palette,
  Image as ImageIcon,
  Sparkles,
  House,
  Layout,
  LayoutListIcon,
  DicesIcon,
} from "lucide-react-native";
import CategorySection from "@/src/components/category/CategorySection";
import WallpaperSection from "@/src/components/wallpaper-list/WallpaperSection";
import CoinHeader from "@/src/components/header/CoinHeader";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "@/src/theme";
import Tab, { TAB_HEIGHT, TAB_WIDTH } from "@/src/components/header/TabHeader";
import TabHeader from "@/src/components/header/TabHeader";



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


export default function Index() {
  const layout = useWindowDimensions();

  const [index, setIndex] = useState(0);

  const pagerRef = useRef<PagerView>(null);

  const tabScrollRef = useRef<ScrollView>(null);

  // Continuous swipe progress
  const progress = useSharedValue(0);

  // Center selected tab inside the tab bar
  const scrollToTab = (nextIndex: number) => {
    const visibleWidth = layout.width - 32;

    const scrollX =
      nextIndex * TAB_WIDTH -
      (visibleWidth - TAB_WIDTH) / 2;

    tabScrollRef.current?.scrollTo({
      x: Math.max(0, scrollX),
      animated: true,
    });
  };

  // --------------------------------
  // Tab Press
  // --------------------------------

  const handleTabPress = (nextIndex: number) => {
    if (nextIndex === index) return;

    pagerRef.current?.setPage(nextIndex);
    scrollToTab(nextIndex);
  };

  // --------------------------------
  // Continuous Pager Scroll
  // --------------------------------

  const handlePageScroll = (event: {
    nativeEvent: {
      position: number;
      offset: number;
    };
  }) => {
    const { position, offset } = event.nativeEvent;

    // This drives the indicator continuously.
    progress.value = position + offset;
  };

  // --------------------------------
  // Page Selected
  // --------------------------------

  const handlePageSelected = (event: {
    nativeEvent: {
      position: number;
    };
  }) => {
    const nextIndex = event.nativeEvent.position;

    setIndex(nextIndex);
    scrollToTab(nextIndex);
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom"]}
    >
      {/* --------------------------------
          Animated Category Bar
      -------------------------------- */}
      <CoinHeader />


      <TabHeader
        handleTabPress={handleTabPress}
        index={index}
        layout={layout}
        progress={progress}
        tabScrollRef={tabScrollRef}
      // key={}
      />
      {/* --------------------------------
          Swipeable Wallpaper Pages
      -------------------------------- */}

      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        orientation="horizontal"
        overdrag={false}
        onPageScroll={handlePageScroll}
        onPageSelected={handlePageSelected}
      >
        {pages.map((item, pageIndex) => (
          <View
            key={pages[pageIndex].label}
            style={styles.page}
          >
            <item.component />
          </View>
        ))}
      </PagerView>
    </SafeAreaView>
  );
}

// ----------------------------------
// Styles
// ----------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111110",
    gap: 0,
  },


  pager: {
    flex: 1,
  },

  page: {
    flex: 1,
  },

  section: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
});
