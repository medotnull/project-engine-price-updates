import type { PricesMap, PriceUpdate } from "./types";

export const PRICES: PricesMap = {};

export function updatePrices(updates: PriceUpdate[]) {
  for (const update of updates) {
    PRICES[update.asset] = {
      price: update.price,
      decimal: update.decimal,
    };
  }
}

export function getPrice(asset: keyof PricesMap) {
  return PRICES[asset];
}