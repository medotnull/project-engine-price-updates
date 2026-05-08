export type Asset = "BTC" | "ETH" | "SOL";

export type PriceEntry = {
  price: number;
  decimal: number;
};

export type PricesMap = Partial<Record<Asset, PriceEntry>>;

export type PriceUpdate = {
  asset: Asset;
  price: number;
  decimal: number;
};

export type PriceUpdatesPayload = {
  price_updates: PriceUpdate[];
};