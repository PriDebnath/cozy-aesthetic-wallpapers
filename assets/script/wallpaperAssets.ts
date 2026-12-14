


export type WallpaperCategory = {
  title: string;
  key: string;
url: string;
}



export type Wallpaper = {
  id: string;
  title: string;
  coin: number;
  preview: number;
  original: string;
  extension: string;
  category: WallpaperCategory;
}

export const wallpaperCategory  =  {
  'pri-created' : {
     key: "pri-created",
     title: "Pri created",
         url:  require("../images/wallpapers/preview/wallpaper-1.png"),

 
  }  
} as const


export const wallpaperAssets: Wallpaper[] = [
  {
    id: "wallpaper-1",
    title: "wallpaper-1",
    category: wallpaperCategory ['pri-created'], 
    coin: 8,
    extension: 'png',
    preview: require("../images/wallpapers/preview/wallpaper-1.png"),
    original:
      "https://raw.githubusercontent.com/PriDebnath/cozy-aesthetic-wallpapers/main/assets/images/wallpapers/original/wallpaper-1",
  },
  {
    id: "wallpaper-2",
    title: "Cozy-duo-fall",
    category: wallpaperCategory ['pri-created'], 

    coin: 8,
    extension: 'png',
    preview: require("../images/wallpapers/preview/wallpaper-2.png"),
    original:
      "https://raw.githubusercontent.com/PriDebnath/cozy-aesthetic-wallpapers/main/assets/images/wallpapers/original/wallpaper-2",
  },
    {
    id: "wallpaper-3",
    title: "Cozy-duo-spring",
    category: wallpaperCategory ['pri-created'], 

    coin: 8,
    extension: 'png',
    preview: require("../images/wallpapers/preview/wallpaper-3.png"),
    original:
      "https://raw.githubusercontent.com/PriDebnath/cozy-aesthetic-wallpapers/main/assets/images/wallpapers/original/wallpaper-3",
  },
]

// console.log({ wallpaperAssets });