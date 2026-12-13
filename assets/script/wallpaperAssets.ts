

export type Wallpaper = {
  id: string;
  title: string;
  coin: number;
  preview: number;
  original: string;
  extension: string;
}

export const wallpaperAssets: Wallpaper[] = [
  {
    id: "wallpaper-1",
    title: "wallpaper-1",
    coin: 8,
    extension: 'png',
    preview: require("../images/wallpapers/preview/wallpaper-1.png"),
    original:
      "https://raw.githubusercontent.com/PriDebnath/cozy-aesthetic-wallpapers/main/assets/images/wallpapers/original/wallpaper-1",
  },
  {
    id: "wallpaper-2",
    title: "Cozy-duo-fall",
    coin: 8,
    extension: 'png',
    preview: require("../images/wallpapers/preview/wallpaper-2.png"),
    original:
      "https://raw.githubusercontent.com/PriDebnath/cozy-aesthetic-wallpapers/main/assets/images/wallpapers/original/wallpaper-2",
  },
    {
    id: "wallpaper-3",
    title: "Cozy-duo-spring",
    coin: 8,
    extension: 'png',
    preview: require("../images/wallpapers/preview/wallpaper-3.png"),
    original:
      "https://raw.githubusercontent.com/PriDebnath/cozy-aesthetic-wallpapers/main/assets/images/wallpapers/original/wallpaper-3",
  },
]

console.log({ wallpaperAssets });