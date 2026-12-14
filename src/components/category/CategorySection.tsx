
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
} from "react-native";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

import { wallpaperCategory } from "@/assets/script/wallpaperAssets";
import { theme } from "@/src/theme";
import { LinearGradient } from "expo-linear-gradient";
// import { theme } from "@/theme";

type Category = (typeof wallpaperCategory)[keyof typeof wallpaperCategory];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const { colors, spacing, radius, font } = theme;
export const PAGE_GRADIENT = ["#FCEAF1", "#FFF8FA", "transparent"] as const;


function CategoryCard({ item }: { item: Category }) {
  const scale = useSharedValue(1);
  const imageScale = useSharedValue(1);

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const imageAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: imageScale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, {
      damping: 12,
      stiffness: 180,
    });

    imageScale.value = withSpring(1.1, {
      damping: 14,
      stiffness: 120,
    });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {
      damping: 12,
      stiffness: 180,
    });

    imageScale.value = withSpring(1, {
      damping: 14,
      stiffness: 120,
    });
  };

  const handlePress = () => {
    // Add category navigation here when needed.
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.card, cardAnimatedStyle]}
    >
      <Animated.View style={[styles.imageContainer, imageAnimatedStyle]}>
        <Image
          source={item.url}
          style={styles.image}
          resizeMode="cover"
        />
      </Animated.View>

      <View style={styles.overlay} />

      <View style={styles.cardContent}>
        <Text style={styles.categoryTitle}>
          {item.title}
        </Text>

        <Text style={styles.categorySubtitle}>
          Explore collection
        </Text>
      </View>
    </AnimatedPressable>
  );
}


export const CATEGORY_SECTION_PAGE_GRADIENT = [
  // colors.brandTertiary,
    "transparent",

  colors.brandTertiary,
  colors.brandTertiary,
  // colors.surface,
] as const;


export default function CategorySection() {
  const categories = Object.values(wallpaperCategory);

  return (   
  <LinearGradient
                colors={CATEGORY_SECTION_PAGE_GRADIENT}
                locations={[0,0.8,1]}
                style={styles.container}
                >

    {/* <View style={styles.container}> */}
    
        
      <View style={styles.header}>
        <Text style={styles.heading}>
          Explore Categories
        </Text>

        <Text style={styles.description}>
          Find wallpapers that match your mood
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {categories.map((item) => (
          <CategoryCard key={item.key} item={item} />
        ))}
      </ScrollView>
    {/* </View> */}
                </LinearGradient>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    marginTop: spacing.lg,
  },

  header: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },

  heading: {
    color: colors.onSurface,
    fontSize: font.xl,
    fontWeight: "800",
  },

  description: {
    color: colors.muted,
    fontSize: font.sm,
    marginTop: spacing.xs,
  },

  list: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },

  card: {
    width: 230,
    height: 145,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.surfaceTertiary,
  },

  imageContainer: {
    ...StyleSheet.absoluteFillObject,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(45, 25, 35, 0.38)",
  },

  cardContent: {
    flex: 1,
    justifyContent: "flex-end",
    padding: spacing.lg,
  },

  categoryTitle: {
    color: "#FFFFFF",
    fontSize: font.lg + 2,
    fontWeight: "800",
  },

  categorySubtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: font.sm - 1,
    marginTop: spacing.xs,
  },
});
