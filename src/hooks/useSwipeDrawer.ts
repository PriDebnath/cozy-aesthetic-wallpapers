
import { useCallback, useState } from "react";
import { useWindowDimensions } from "react-native";

import {
  Easing,
  runOnJS,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { Gesture } from "react-native-gesture-handler";

const DURATION = 350;
const CLOSE_THRESHOLD = 80;
const VELOCITY_THRESHOLD = 700;

interface UseSwipeDrawerOptions {
  widthRatio?: number;
  maxWidth?: number;
}

export function useSwipeDrawer({
  widthRatio = 0.88,
  maxWidth = 400,
}: UseSwipeDrawerOptions = {}) {
  const { width } = useWindowDimensions();

  const drawerWidth = Math.min(width * widthRatio, maxWidth);

  const [visible, setVisible] = useState(false);

  const translateX = useSharedValue(drawerWidth);
  const backdropOpacity = useSharedValue(0);

  const open = useCallback(() => {
    translateX.value = drawerWidth;
    backdropOpacity.value = 0;

    setVisible(true);

    requestAnimationFrame(() => {
      translateX.value = withTiming(0, {
        duration: DURATION,
        easing: Easing.out(Easing.cubic),
      });

      backdropOpacity.value = withTiming(1, {
        duration: DURATION,
      });
    });
  }, [drawerWidth, translateX, backdropOpacity]);

  const close = useCallback(() => {
    translateX.value = withTiming(
      drawerWidth,
      {
        duration: DURATION,
        easing: Easing.in(Easing.cubic),
      },
      (finished) => {
        if (finished) {
          runOnJS(setVisible)(false);
        }
      }
    );

    backdropOpacity.value = withTiming(0, {
      duration: DURATION,
    });
  }, [drawerWidth, translateX, backdropOpacity]);

  const gesture = Gesture.Pan()
    .activeOffsetX(10)
    .failOffsetY([-15, 15])
    .onUpdate((event) => {
      translateX.value = Math.max(0, event.translationX);
    })
    .onEnd((event) => {
      const shouldClose =
        event.translationX > CLOSE_THRESHOLD ||
        event.velocityX > VELOCITY_THRESHOLD;

      if (shouldClose) {
        runOnJS(close)();
      } else {
        translateX.value = withTiming(0, {
          duration: 200,
          easing: Easing.out(Easing.cubic),
        });
      }
    });

  return {
    visible,
    drawerWidth,
    translateX,
    backdropOpacity,
    open,
    close,
    gesture,
  };
}
