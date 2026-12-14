
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Linking,
  Alert,
  Image,

} from "react-native";

import { Sparkles, X, ExternalLink, Globe, FolderGit2Icon, Mail, CircleLetterG } from "lucide-react-native";

import { SwipeDrawer } from "@/src/components/drawer/SwipeDrawer";
import { useSwipeDrawer } from "@/src/hooks/useSwipeDrawer";
import { theme } from "@/src/theme";
let logoSource  =require("../../../../../assets/images/brand/in-app-logo.jpg")

const { colors, radius, spacing, font } = theme;

const side = "left" as const;

export default function LogoHeader() {
  const drawer = useSwipeDrawer({ side });

  const openLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert("Unable to open link");
    }
  };

  return (
    <>
      {/* Logo only */}
      <Pressable
        onPress={drawer.open}
        accessibilityRole="button"
        accessibilityLabel="Open app menu"
        style={({ pressed }) => [
          styles.logo,
          pressed && styles.pressed,
        ]}
      >
   
            <Image
                  source={logoSource}
             
                  style={{
    width: "100%",
    height: "100%",
    borderRadius:100,
  }}
                  resizeMode="cover"
                />
      </Pressable>

      {/* Left drawer */}
      <SwipeDrawer
        visible={drawer.visible}
        width={drawer.drawerWidth}
        translateX={drawer.translateX}
        backdropOpacity={drawer.backdropOpacity}
        gesture={drawer.gesture}
        onClose={drawer.close}
        side={side}
      >
        <View style={styles.drawerContent}>
          <Pressable
            style={styles.closeButton}
            onPress={drawer.close}
          >
            <X size={21} color={colors.onSurfaceSecondary} />
          </Pressable>

          {/* App branding */}
          <View style={styles.brandSection}>
            <View style={styles.largeLogo}>
                <Image
                  source={logoSource}
          
                  style={{
    width: "100%",
    height: "100%",
    borderRadius:100,
  }}
                  resizeMode="cover"
                />
            </View>

            <Text style={styles.appName}>Cozy Wallpaper</Text>

            <Text style={styles.description}>
              Discover beautiful wallpapers and give your screen
              a fresh, cozy look.
            </Text>
          </View>

          <View style={styles.divider} />

          {/* External links */}
          <Text style={styles.sectionTitle}>EXPLORE</Text>

          <Pressable
            style={styles.linkItem}
            onPress={() => openLink("https://pridebnath.github.io/portfolio-v2/")}
          >
            <Globe size={20} color={colors.brand} />
            <Text style={styles.linkText}>Website</Text>
            <ExternalLink size={16} color={colors.muted} />
          </Pressable>

          {/* <Pressable
            style={styles.linkItem}
            onPress={() => openLink("https://github.com/PriDebnath")}
          >
            <CircleLetterG size={20} color={colors.brand} />
            <Text style={styles.linkText}>GitHub</Text>
            <ExternalLink size={16} color={colors.muted} />
          </Pressable> */}

          {/* <Pressable
            style={styles.linkItem}
            onPress={() => openLink("mailto:support@example.com")}
          >
            <Mail size={20} color={colors.brand} />
            <Text style={styles.linkText}>Contact us</Text>
            <ExternalLink size={16} color={colors.muted} />
          </Pressable> */}

          <View style={styles.footer}>
            {/* <Text style={styles.footerText}>Cozy Wallpaper</Text> */}
            <Text style={styles.version}>Made with ❤️ by Pritam Debnath</Text>
          </View>
        </View>
      </SwipeDrawer>
    </>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.brandPrimary,
    justifyContent: "center",
    alignItems: "center",
  },

  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.95 }],
  },

  drawerContent: {
    flex: 1,
    paddingTop: spacing.xxl,
  },

  closeButton: {
    position: "absolute",
    top: spacing.md,
    right: spacing.md,
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceTertiary,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },

  brandSection: {
    alignItems: "center",
    paddingHorizontal: spacing.md,
    marginTop: spacing.xxl,
    marginBottom: spacing.xl,
  },

  largeLogo: {
    width: 120,
    height: 120,
    borderRadius: 100,
    borderColor:colors.brandPrimary,
    backgroundColor: colors.brandPrimary,
    justifyContent: "center",
    alignItems: "center",
    borderWidth:radius.xs,
    marginBottom: spacing.md,
  },

  appName: {
    fontSize: font.xxl,
    fontWeight: "900",
    color: colors.onSurface,
  },

  description: {
    color: colors.muted,
    fontSize: font.sm,
    lineHeight: 21,
    textAlign: "center",
    marginTop: spacing.sm,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.lg,
  },

  sectionTitle: {
    color: colors.muted,
    fontSize: font.sm - 2,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: spacing.md,
  },

  linkItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  linkText: {
    flex: 1,
    color: colors.onSurface,
    fontSize: font.base,
    fontWeight: "600",
  },

  footer: {
    marginTop: "auto",
    paddingVertical: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: "center",
  },

  footerText: {
    color: colors.onSurface,
    fontWeight: "700",
  },

  version: {
    color: colors.muted,
    fontSize: font.sm,
    marginTop: spacing.xs,
  },
});
