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

import { router } from "expo-router";
import { wallpaperCategory } from "@/assets/script/wallpaperAssets";
// import { wallpaperCategory } from "@/src/constants/wallpaper-category";

type Category = (typeof wallpaperCategory)[keyof typeof wallpaperCategory];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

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
    scale.value = withSpring(0.95, {
      damping: 12,
      stiffness: 180,
    });

    imageScale.value = withSpring(1.12, {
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
    // router.push({
    // //   pathname: "/category/[category]",
    //   params: { category: item.key },
    // });
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.card, cardAnimatedStyle]}
    >
      <Animated.View style={[styles.imageContainer, imageAnimatedStyle]}>
        {/* <Image
          source={{ uri: item.url }}
          style={styles.image}
          resizeMode="cover"
        /> */}
          <Image
                  source={item.url}
                  style={styles.image}
                  resizeMode="cover"
                />
      </Animated.View>

      <View style={styles.overlay} />

      <View style={styles.cardContent}>
        <Text style={styles.categoryTitle}>{item.title}</Text>
        <Text style={styles.categorySubtitle}>Explore collection</Text>
      </View>
    </AnimatedPressable>
  );
}

export default function CategorySection() {
  const categories = Object.values(wallpaperCategory);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Explore Categories</Text>
          <Text style={styles.description}>
            Find wallpapers that match your mood
          </Text>
        </View>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // marginTop: 24,
  },

  header: {
    paddingHorizontal: 8*2,
    // marginBottom: 16,
  },

  heading: {
    color: "#F5F1E9",
    fontSize: 20,
    fontWeight: "700",
  },

  description: {
    color: "#92908B",
    fontSize: 12,
    marginTop: 5,
  },

  list: {
    paddingHorizontal: 20,
    paddingVertical: 4,
    gap: 14,
  },

  card: {
    width: 230,
    height: 145,
    borderRadius: 22,
    overflow: "hidden",
    backgroundColor: "#292925",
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
    backgroundColor: "rgba(0,0,0,0.32)",
  },

  cardContent: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
  },

  categoryTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },

  categorySubtitle: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 11,
    marginTop: 4,
  },
});