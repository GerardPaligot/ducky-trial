// The price of one parcel, in cents.
export function parcelPrice(grams) {
  if (!(grams > 0)) throw new RangeError("The weight must be positive.");
  if (grams <= 1000) return 500;
  return 500 + Math.ceil((grams - 1000) / 1000) * 200;
}
