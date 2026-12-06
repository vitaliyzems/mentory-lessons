export function groupBy<T>(
  items: T[],
  getKey: (item: T) => string,
): Record<string, T[]> {
  const result: Record<string, T[]> = Object.create(null);

  for (const item of items) {
    const key = getKey(item);

    if (!Object.prototype.hasOwnProperty.call(result, key)) {
      result[key] = [];
    }

    result[key].push(item);
  }

  return result;
}
