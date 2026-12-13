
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
} from "lucide-react-native";

// ----------------------------------
// Configuration
// ----------------------------------

const TAB_WIDTH = 100;
const TAB_HEIGHT = 64;

const TAB_KEYS = [
  "all",
  "nature",
  "anime",
  "minimal",
  "aesthetic",
];

const TAB_LABELS = [
  "All",
  "Nature",
  "Anime",
  "Minimal",
  "Aesthetic",
];

// Width of the animated background for each category
const PILL_WIDTHS = [54, 78, 72, 80, 90];

// Center the pill inside each tab
const PILL_POSITIONS = PILL_WIDTHS.map(
  (width, index) =>
    index * TAB_WIDTH + (TAB_WIDTH - width) / 2
);

// ----------------------------------
// Wallpaper Sections
// ----------------------------------

const All = () => <Section title="All Wallpapers" />;
const Nature = () => <Section title="Nature Wallpapers" />;
const Anime = () => <Section title="Anime Wallpapers" />;
const Minimal = () => <Section title="Minimal Wallpapers" />;
const Aesthetic = () => <Section title="Aesthetic Wallpapers" />;

function Section({ title }: { title: string }) {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const pages = [
  All,
  Nature,
  Anime,
  Minimal,
  Aesthetic,
];

// ----------------------------------
// Icons
// ----------------------------------

const icons = [
  ImageIcon,
  Trees,
  Sparkles,
  Palette,
  House,
];

// ----------------------------------
// Animated Indicator
// ----------------------------------

function SlidingIndicator({
  progress,
}: {
  progress:  SharedValue<number>;
  // progress: Animated.SharedValue<number>;
}) {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [0, 1, 2, 3, 4];

    const width = interpolate(
      progress.value,
      inputRange,
      PILL_WIDTHS,
      Extrapolation.CLAMP
    );

    const translateX = interpolate(
      progress.value,
      inputRange,
      PILL_POSITIONS,
      Extrapolation.CLAMP
    );

    return {
      width,
      transform: [{ translateX }],
    };
  });

  return (
    <Animated.View
      style={[
        styles.indicator,
        animatedStyle,
      ]}
    />
  );
}

// ----------------------------------
// Animated Category Tab
// ----------------------------------

type CategoryTabProps = {
  index: number;
  selectedIndex: number;
  progress: SharedValue<number>;
  onPress: () => void;
};

function CategoryTab({
  index,
  selectedIndex,
  progress,
  onPress,
}: CategoryTabProps) {
  const Icon = icons[index];

  const labelWidths = [20, 43, 36, 44, 54];

  const labelStyle = useAnimatedStyle(() => {
    const width = interpolate(
      progress.value,
      [index - 1, index, index + 1],
      [0, labelWidths[index], 0],
      Extrapolation.CLAMP
    );

    const opacity = interpolate(
      progress.value,
      [index - 0.7, index, index + 0.7],
      [0, 1, 0],
      Extrapolation.CLAMP
    );

    return {
      width,
      opacity,
    };
  });

  const focused = selectedIndex === index;

  return (
    <Pressable
      onPress={onPress}
      style={styles.tabButton}
    >
      <View style={styles.tabContent}>
        <Icon
          size={19}
          color={focused ? "#24211D" : "#92908B"}
          strokeWidth={2.2}
        />

        <Animated.View
          style={[
            styles.labelContainer,
            labelStyle,
          ]}
        >
          <Text
            numberOfLines={1}
            style={styles.label}
          >
            {TAB_LABELS[index]}
          </Text>
        </Animated.View>
      </View>
    </Pressable>
  );
}

// ----------------------------------
// Main Screen
// ----------------------------------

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

      <View style={styles.tabWrapper}>
        <ScrollView
          ref={tabScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          bounces={false}
          style={[
            styles.tabScroll,
            { width: layout.width - 32 },
          ]}
        >
          <View style={styles.tabTrack}>
            {/* Single animated background */}

            <SlidingIndicator progress={progress} />

            {/* Category buttons */}

            <View style={styles.tabRow}>
              {TAB_KEYS.map((key, tabIndex) => (
                <CategoryTab
                  key={key}
                  index={tabIndex}
                  selectedIndex={index}
                  progress={progress}
                  onPress={() => handleTabPress(tabIndex)}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      </View>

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
        {pages.map((Page, pageIndex) => (
          <View
            key={TAB_KEYS[pageIndex]}
            style={styles.page}
          >
            <Page />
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
  },

  tabWrapper: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    alignItems: "center",
  },

  tabScroll: {
    height: TAB_HEIGHT,
    backgroundColor: "#22221F",
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "#34342F",
  },

  tabTrack: {
    width: TAB_WIDTH * TAB_KEYS.length,
    height: TAB_HEIGHT,
    position: "relative",
  },

  // Moving pill
  indicator: {
    position: "absolute",
    top: 6,
    left: 0,
    height: 52,
    backgroundColor: "#E9E2D5",
    borderRadius: 28,
    zIndex: 0,
  },

  tabRow: {
    flexDirection: "row",
    height: TAB_HEIGHT,
    zIndex: 1,
  },

  tabButton: {
    width: TAB_WIDTH,
    height: TAB_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },

  tabContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },

  labelContainer: {
    overflow: "hidden",
  },

  label: {
    color: "#24211D",
    fontSize: 12,
    fontWeight: "700",
    includeFontPadding: false,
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
