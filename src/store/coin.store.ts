import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import * as SecureStore from "expo-secure-store";

type Store = {
  coin: string;
  setCoin: (coin: string) => void;
  clearCoin: () => void;
};

const key = "coin";

const secureStorage = {
  getItem: async (name: string) => {
    return await SecureStore.getItemAsync(name);
  },

  setItem: async (name: string, value: string) => {
    await SecureStore.setItemAsync(name, value);
  },

  removeItem: async (name: string) => {
    await SecureStore.deleteItemAsync(name);
  },
};

export const useCoinStore = create<Store>()(
  persist(
    (set) => ({
      coin: "10",

      setCoin: (coin) => set({ coin }),

      clearCoin: () => set({ coin: "" }),
    }),
    {
      name: key,
      storage: createJSONStorage(() => secureStorage),
    }
  )
);