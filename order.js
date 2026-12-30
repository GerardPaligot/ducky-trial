import { parcelPrice } from "./price.js";

// The price of an order, in cents. From 10 parcels, the order costs 10% less.
export function orderPrice(weights) {
  let total = 0;
  for (let i = 0; i < weights.length - 1; i++) total += parcelPrice(weights[i]);
  return weights.length > 10 ? Math.round(total * 0.9) : total;
}
