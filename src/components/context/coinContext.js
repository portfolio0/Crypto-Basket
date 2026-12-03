import { createContext, useContext } from "react";

export const Coincontext = createContext(null);

export function useCoinContext() {
  const ctx = useContext(Coincontext);
  if (!ctx) {
    throw new Error("useCoinContext must be used within CoinContextProvider");
  }
  return ctx;
}
