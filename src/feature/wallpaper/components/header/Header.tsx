
import React from "react";

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";

import Animated from "react-native-reanimated";

import {
  Coins,
  PlusCircle,
  X,
} from "lucide-react-native";
import { SwipeDrawer } from "@/src/components/drawer/SwipeDrawer";
import { useAnimatedNumber } from "@/src/hooks/useAnimatedNumber";
import { useSwipeDrawer } from "@/src/hooks/useSwipeDrawer";
import { theme } from "@/src/theme";
import CoinHeader from "./CoinHeader";
import LogoHeader from "./LogoHeader";
import { LinearGradient } from "expo-linear-gradient";

const { colors, radius, spacing, font } = theme;
export const PAGE_GRADIENT = [
  colors.brandTertiary,
  // colors.brandTertiary,
  "transparent",
] as const;

export default function Header() {


  return (
    <>
   
         <LinearGradient
              colors={PAGE_GRADIENT}
              locations={[0.2,1]}
              style={styles.header}
              pointerEvents="box-none"
            >

   {/* <View style={styles.header}
      > */}
     <LogoHeader/>
     <CoinHeader/>
      {/* </View> */}

            </LinearGradient>
    
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    paddingBottom:spacing.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // backgroundColor: colors.brandTertiary,
  },

});
