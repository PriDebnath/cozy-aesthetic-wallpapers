import { pages } from "@/app";
import { theme } from "@/src/theme";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, View,StyleSheet, ScaledSize, Pressable , Text} from "react-native";


import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  type SharedValue,
} from "react-native-reanimated";



interface Props{
 tabScrollRef: React.RefObject<ScrollView | null>
   layout: ScaledSize 
     progress: SharedValue<number>
       handleTabPress: (nextIndex: number) => void
       index: number
}


export const TAB_WIDTH = 100;
export const TAB_HEIGHT = 64;
 
// Width of the animated background for each category
export const PILL_WIDTHS = [54, 78, 72, 80, 90];

// Center the pill inside each tab
export const PILL_POSITIONS = PILL_WIDTHS.map(
  (width, index) =>
    index * TAB_WIDTH + (TAB_WIDTH - width) / 2
);

 
export const PAGE_GRADIENT = [theme.colors.brandTertiary, "#FFF8FA", "transparent"] as const;

export default function TabHeader(props: Props) {
  let { 
    index,
    tabScrollRef,
    layout,
progress,
handleTabPress,
   } = props

return(

  
     <LinearGradient
          colors={PAGE_GRADIENT}
          locations={[0, 0.55, 1]}
          // style={styles.headerBackground}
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
              { width: layout.width - 32 },
            ]}
          >
            <View style={styles.tabTrack}>
              {/* Single animated background */}
  
              <SlidingIndicator progress={progress} />
  
              {/* Category buttons */}
  
              <View style={styles.tabRow}>
                {pages.map((item, tabIndex) => (
                  <CategoryTab
                    key={item.label  }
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
        </LinearGradient>
  
)

}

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
  const Icon = pages[index].icon;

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
            {pages[index].label}
          </Text>
        </Animated.View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({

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
  },  tabTrack: {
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
    color: "#24211D",
    fontSize: 12,
    fontWeight: "700",
    includeFontPadding: false,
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
}
)