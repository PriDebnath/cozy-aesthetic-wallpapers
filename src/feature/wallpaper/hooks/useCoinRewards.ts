
import { useState, useCallback } from "react";
import { useCoinStore } from "../store/coin.store";

export function useCoinRewards() {
  const coin = useCoinStore((state) => state.coin);
  const setCoin = useCoinStore((state) => state.setCoin);

  const [adding, setAdding] = useState(false);

  const addCoins = useCallback((amount: number) => {
    if (adding || amount <= 0) return false;

    setAdding(true);

    setCoin(
      (Number(coin) + amount).toString()
    );

    setAdding(false);

    return true;
  }, [coin, setCoin, adding]);

  return {
    coin,
    adding,
    addCoins,
  };
}
