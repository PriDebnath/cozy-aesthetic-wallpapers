import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

const name = "Cozy Aesthetic Wallpapers"
const packageName = "com.pri.cozy_wallpaper"

export default {
  expo: {
    "name": name,
    "slug": name,
    version: "1.1.1",
    orientation: "portrait",
    icon: "./assets/images/pri.cropped.5.jpg",
    scheme:name,
    userInterfaceStyle: "automatic",
    newArchEnabled: true, // making it `false` cause error in CICD
    ios: {
      supportsTablet: true,
      bundleIdentifier: packageName,
    },

    android: {
      // "googleServicesFile": "./google-services.json",
      adaptiveIcon: {
        foregroundImage: "./assets/images/pri.cropped.5.jpg",
        backgroundColor: "#000000",
      },
      edgeToEdgeEnabled: true,
      "softwareKeyboardLayoutMode": "resize",
      package: packageName,
      versionCode: 1,
      permissions: [
        "READ_EXTERNAL_STORAGE",
      ],
    },

    web: {
      bundler: "metro",
      output: "single",
      favicon: "./assets/images/pri.cropped.5.jpg",
    },

    plugins: [
      "expo-router",
    [
        "expo-splash-screen",
        {
          image: "./assets/images/pri.cropped.5.jpg",
          imageWidth: 360,
          resizeMode: "cover",
          backgroundColor: "#ffffff",
        },
      ],


      // [
      //   "expo-image-picker",
      //   {
      //     photosPermission:
      //       "Attach photos of scrap items for pickup",
      //     cameraPermission:
      //       "Take photos of scrap items for pickup",
      //   },
      // ],

      // [
      //   // "@dhana-cs/react-native-truecaller", // shows error: SyntaxError: Unexpected token 'typeof'
      //     "./node_modules/@dhana-cs/react-native-truecaller/plugins/withTruecaller.js",
      //   {
      //     clientId: process.env.EXPO_PUBLIC_TRUECALLER_CLIENT_ID,
      //   },
      // ],
      // [
      //   "expo-truecaller",
      //   {
      //     "androidClientId": process.env.EXPO_PUBLIC_TRUECALLER_CLIENT_ID,
      //     // "iosAppKey": "YOUR_IOS_APP_KEY",
      //     // "iosAppLink": "https://your-app-link.com"
      //   }
      // ],
      // [
      //      "expo-notifications",
      //   {
      //     "icon":  "./assets/images/icon.jpg",
      //     "color": "#ffffff",
      //     "defaultChannel": "default",
      //     "sounds": [
      //       "./assets/sounds/thoribass__notification3.wav",
      //       "./assets/sounds/bloodpixelhero__notification.wav",
      //     ],
      //     "enableBackgroundRemoteNotifications": false
      //   }
      // ],
         "./plugins/withAndroidSigning",
          "./plugins/withOptionalPortrait.js",
          
              "react-native-quick-crypto",
                  "expo-secure-store",
      [
        "expo-build-properties",
        {
          android: {
            enableMinifyInReleaseBuilds: true,
            enableShrinkResourcesInReleaseBuilds: true,
          },
        },
      ],
    ],

    experiments: {
      typedRoutes: true,
    },
  },
};