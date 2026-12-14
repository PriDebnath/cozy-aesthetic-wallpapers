
// import { pages } from "@/app";
import { pages } from "@/app/_layout";
import { theme } from "@/src/theme";
import { LinearGradient } from "expo-linear-gradient";
import {
  ScrollView,
  View,
  StyleSheet,
  ScaledSize,
  Pressable,
  Text,
} from "react-native";

import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  type SharedValue,
} from "react-native-reanimated";

interface Props {
  tabScrollRef: React.RefObject<ScrollView | null>;
  layout: ScaledSize;
  progress: SharedValue<number>;
  handleTabPress: (nextIndex: number) => void;
  index: number;
}

const { colors, spacing, radius, font } = theme;

// export const TAB_WIDTH = 100;
// export const TAB_HEIGHT = 64;

export const TAB_HEIGHT = 44;

export const TAB_PADDING = 4;

export const TAB_WIDTH = 180;

export const PILL_WIDTHS = [80, 78, 72, 80, 90];

export const PILL_POSITIONS = PILL_WIDTHS.map(
  (width, index) =>
    index * TAB_WIDTH + (TAB_WIDTH - width) / 2
);

export const PAGE_GRADIENT = [
  // colors.brandTertiary,
  // colors.brandTertiary,
  "transparent",
  "transparent",
] as const;

export default function TabHeader({
  index,
  tabScrollRef,
  layout,
  progress,
  handleTabPress,
}: Props) {
  const tabWidth = Math.max(
  100,
  (layout.width - 32) / pages.length
);

  return (
    <LinearGradient
      colors={PAGE_GRADIENT}
      locations={[0,1]}
      style={styles.headerBackground}
      pointerEvents="box-none"
    >
      <View style={styles.tabWrapper}>
        <ScrollView
          ref={tabScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          bounces={false}
          style={[
            styles.tabScroll,
            { width: layout.width - spacing.xxl },
          ]}
        >
          {/* <View style={styles.tabTrack}> */}
            <View
  style={[
    styles.tabTrack,
    { width: tabWidth * pages.length },
  ]}
>
            <SlidingIndicator progress={progress} tabWidth={tabWidth} />

            <View style={styles.tabRow}>
              {pages.map((item, tabIndex) => (
                <CategoryTab
                  // key={item.label}
                  // index={tabIndex}
                  // selectedIndex={index}
                  // progress={progress}
                  // onPress={() => handleTabPress(tabIndex)}
                    key={item.label}
        index={tabIndex}
        selectedIndex={index}
        progress={progress}
        onPress={() => handleTabPress(tabIndex)}
        tabWidth={tabWidth}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

// function SlidingIndicator({
//   progress,
// }: {
//   progress: SharedValue<number>;
// }) {
//   const animatedStyle = useAnimatedStyle(() => {
//     const inputRange = [0, 1, 2, 3, 4];

//     const width = interpolate(
//       progress.value,
//       inputRange,
//       PILL_WIDTHS,
//       Extrapolation.CLAMP
//     );

//     const translateX = interpolate(
//       progress.value,
//       inputRange,
//       PILL_POSITIONS,
//       Extrapolation.CLAMP
//     );

//     return {
//       width,
//       transform: [{ translateX }],
//     };
//   });

//   return (
//     <Animated.View
//       style={[styles.indicator, animatedStyle]}
//     />
//   );
// }


function SlidingIndicator({
  progress,
  tabWidth,
}: {
  progress: SharedValue<number>;
  tabWidth: number;
}) {
  const animatedStyle = useAnimatedStyle(() => ({
    width: tabWidth - TAB_PADDING * 2,
    transform: [
      {
        translateX:
          progress.value * tabWidth + TAB_PADDING,
      },
    ],
  }));

  return (
    <Animated.View
      style={[styles.indicator, animatedStyle]}
    />
  );
}


type CategoryTabProps = {
  index: number;
  selectedIndex: number;
  tabWidth:number
  progress: SharedValue<number>;
  onPress: () => void;
};

function CategoryTab({
  index,
  selectedIndex,
  progress,
  onPress,
  tabWidth,
}: CategoryTabProps) {
  const Icon = pages[index].icon;

  const labelWidths = [48, 40,];

  const labelStyle = useAnimatedStyle(() => {
    const width = interpolate(
      progress.value,
      [index - 1, index, index + 1],
      [0, labelWidths[index] ?? 40, 0],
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
      // style={styles.tabButton}
      style={
       {   width: tabWidth,
  height: TAB_HEIGHT,
  alignItems: "center",
  justifyContent: "center",
    }  }
    >
      <View style={styles.tabContent}>
        <Icon
          size={19}
          color={
            focused
              ? colors.brandTextColor
              : colors.muted
          }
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
            {pages[index].label}
          </Text>
        </Animated.View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  headerBackground: {
    paddingBottom: spacing.sm,
  },

  tabWrapper: {
    paddingHorizontal: spacing.lg,
    // paddingTop: spacing.md,
    // paddingBottom: spacing.sm,
    alignItems: "center",
  },

  tabScroll: {
    height: TAB_HEIGHT,
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.pill,
    // borderWidth: 1,
    borderColor: colors.border,
  },

  tabTrack: {
    width: TAB_WIDTH * pages?.length,
    height: TAB_HEIGHT,
    position: "relative",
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

  tabRow: {
    flexDirection: "row",
    height: TAB_HEIGHT,
    zIndex: 1,
  },

  labelContainer: {
    overflow: "hidden",
  },

  label: {
    color: colors.brandTextColor,
    fontSize: font.sm,
    fontWeight: "800",
    includeFontPadding: false,
  },

  // indicator: {
  //   position: "absolute",
  //   top: 6,
  //   left: 0,
  //   height: 52,
  //   backgroundColor: colors.brandTertiary,
  //   borderRadius: radius.pill,
  //   zIndex: 0,
  // },
 indicator: {
  position: "absolute",
  // top: TAB_PADDING/2,
  top: TAB_PADDING ,
  left: 0,
  height: TAB_HEIGHT - TAB_PADDING * 2,
  backgroundColor: colors.brandTertiary,
  borderRadius: radius.pill,
  zIndex: 0,

},
});
