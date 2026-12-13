import { Pressable } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";


export function BouncyButton({
  children,
  onPress,
  style,
  disabled = false,
}: {
  children: React.ReactNode;
  onPress: () => void;
  style?: any;
  disabled?: boolean;
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        disabled={disabled}
        style={style}
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.93, {
            damping: 50,
            stiffness: 250,
          });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, {
            damping: 20,
            stiffness: 180,
          });
        }}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}
