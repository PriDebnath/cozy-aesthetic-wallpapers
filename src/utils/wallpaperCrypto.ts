

// import { Asset } from "expo-asset";
// import * as FileSystem from "expo-file-system/legacy";
// // import { createDecipheriv } from "react-native-quick-crypto";
// import { Buffer } from "buffer";
// import { wallpaperAssets } from "@/assets/script/wallpaperAssets";
// import { Buffer as CustomBuffer, createDecipheriv } from "react-native-quick-crypto";
// // import { wallpaperAssets } from "@/assets/wallpaperAssets";

// const KEY_HEX = process.env.EXPO_PUBLIC_WALLPAPER_KEY_HEX || "";

// if (!/^[0-9a-fA-F]{64}$/.test(KEY_HEX)) {
//   throw new Error("Invalid wallpaper encryption key");
// }

// const KEY = Buffer.from(KEY_HEX, "hex");

// export async function decryptWallpaper(
//   wallpaperId: string
// ): Promise<string> {
//   // 1. Find encrypted asset
//   const assetModule = wallpaperAssets[wallpaperId]?.original;

//   if (!assetModule) {
//     throw new Error(`Wallpaper not found: ${wallpaperId}`);
//   }

//   // 2. Load bundled asset
//   const asset = Asset.fromModule(assetModule);
//   await asset.downloadAsync();

//   if (!asset.localUri) {
//     throw new Error("Unable to load encrypted wallpaper");
//   }

//   // 3. Read encrypted file as Base64
//   const base64 = await FileSystem.readAsStringAsync(
//     asset.localUri,
//     {
//       encoding: FileSystem.EncodingType.Base64,
//     }
//   );

//   const encryptedData = Buffer.from(base64, "base64");

//   if (encryptedData.length <= 28) {
//     throw new Error("Invalid encrypted wallpaper file");
//   }

//   // 4. Extract encryption components
//   const iv = encryptedData.subarray(0, 12);
//   const authTag = encryptedData.subarray(12, 28);
//   const ciphertext = encryptedData.subarray(28);

//   // 5. Decrypt using AES-256-GCM
//   const decipher = createDecipheriv(
//     "aes-256-gcm",
//     KEY,
//     iv
//   );
//   decipher.setAuthTag( authTag as unknown as CustomBuffer);

//   const decrypted = Buffer.concat([
//     decipher.update(ciphertext),
//     decipher.final(),
//   ]);

//   // 6. Save decrypted WebP in cache
//   const directory = `${FileSystem.cacheDirectory}wallpapers/`;

//   await FileSystem.makeDirectoryAsync(directory, {
//     intermediates: true,
//   });

//   const outputPath = `${directory}${wallpaperId}.webp`;

//   await FileSystem.writeAsStringAsync(
//     outputPath,
//     decrypted.toString("base64"),
//     {
//       encoding: FileSystem.EncodingType.Base64,
//     }
//   );

//   console.log("Decrypted size:", decrypted.length);

// console.log(
//   "WebP signature:",
//   decrypted.subarray(0, 12).toString("ascii")
// );

// console.log("Output path:", outputPath);

//   return outputPath;
// }

import * as FileSystem from "expo-file-system/legacy";
import { Buffer } from "buffer";
import {
  Buffer as CustomBuffer,
  createDecipheriv,
} from "react-native-quick-crypto";

const KEY_HEX = process.env.EXPO_PUBLIC_WALLPAPER_KEY_HEX || "";

if (!/^[0-9a-fA-F]{64}$/.test(KEY_HEX)) {
  throw new Error("Invalid wallpaper encryption key");
}

const KEY = Buffer.from(KEY_HEX, "hex");

export async function decryptWallpaper(
  url: string,
  extension: string,
  wallpaperId: string
): Promise<string> {
  // 1. Fetch encrypted wallpaper from GitHub
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Failed to download wallpaper: ${response.status}`
    );
  }

  // 2. Read encrypted response
  const arrayBuffer = await response.arrayBuffer();

  const encryptedData = Buffer.from(arrayBuffer);

  if (encryptedData.length <= 28) {
    throw new Error("Invalid encrypted wallpaper file");
  }

  // 3. Extract encryption components
  // Format: IV (12) + Auth Tag (16) + Ciphertext

  const iv = encryptedData.subarray(0, 12);
  const authTag = encryptedData.subarray(12, 28);
  const ciphertext = encryptedData.subarray(28);

  // 4. Decrypt original image using AES-256-GCM
  const decipher = createDecipheriv(
    "aes-256-gcm",
    KEY,
    iv
  );

  decipher.setAuthTag(
    authTag as unknown as CustomBuffer
  );

  const decrypted = Buffer.concat([
    decipher.update(ciphertext),
    decipher.final(),
  ]);

  // 5. Save original image without modifying its bytes
  const directory = `${FileSystem.cacheDirectory}wallpapers/`;

  await FileSystem.makeDirectoryAsync(directory, {
    intermediates: true,
  });

  const outputPath = `${directory}${wallpaperId}.${extension}`;

  await FileSystem.writeAsStringAsync(
    outputPath,
    decrypted.toString("base64"),
    {
      encoding: FileSystem.EncodingType.Base64,
    }
  );

  console.log("Wallpaper downloaded:", wallpaperId);
  console.log("Encrypted size:", encryptedData.length);
  console.log("Decrypted size:", decrypted.length);
  console.log("Output path:", outputPath);

  return outputPath;
}
