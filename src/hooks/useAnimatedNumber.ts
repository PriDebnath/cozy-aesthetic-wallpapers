
import { useEffect } from "react";
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export function useAnimatedNumber(
  value: number | string,
  duration = 800
) {
  const animatedValue = useSharedValue(Number(value) || 0);

  useEffect(() => {
    animatedValue.value = withTiming(
      Number(value) || 0,
      {
        duration,
        easing: Easing.out(Easing.cubic),
      }
    );
  }, [value, duration, animatedValue]);

  const animatedProps = useAnimatedProps(() => {
    const result = Math.round(animatedValue.value).toString();

    return {
      text: result,
      defaultValue: result,
    };
  });

  return animatedProps;
}
