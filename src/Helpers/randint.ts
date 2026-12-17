export function randint(min: number, max: number): number {
  const low = Math.ceil(min);
  const high = Math.floor(max);

  if (low > high) {
    throw new RangeError(`No integers between ${min} and ${max}`);
  }

  return Math.floor(Math.random() * (high - low + 1)) + low;
}