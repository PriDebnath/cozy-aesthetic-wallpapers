

import { useEffect } from "react";
// import { View, ActivityIndicator, StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";
import { theme } from "@/src/theme";
// test-decryption.tsx

import { useState } from "react";
import {
  View,
  Text,
  Image,
  Button,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { decryptWallpaper } from "@/src/utils/wallpaperCrypto";

function TestDecryptionScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDecrypt() {
    try {
      setLoading(true);
      setError(null);
      setImageUri(null);

      const uri = await decryptWallpaper("wallpaper-001");
console.log({uri});

      setImageUri(uri);
    } catch (err) {
      console.error("Decryption failed:", err);
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wallpaper Decryption Test</Text>

      <Button
        title="Decrypt Wallpaper"
        onPress={handleDecrypt}
        disabled={loading}
      />

      {loading && <ActivityIndicator size="large" />}

      {error && <Text style={styles.error}>{error}</Text>}

<View
  style={{
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  }}
>
        {imageUri && (

  <Image
    source={{ uri: imageUri }}
    style={{
      width: 300,
      height: 500,
      backgroundColor: "red",
    }}
    resizeMode="contain"
  />
        )
      }
</View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111",
  },
  title: {
    color: "white",
    fontSize: 20,
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 450,
    marginTop: 20,
  },
  error: {
    color: "red",
    marginTop: 15,
  },
});
