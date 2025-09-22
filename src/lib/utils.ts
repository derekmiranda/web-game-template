export const arrayify = (v: unknown | unknown[]) =>
  Array.isArray(v) ? v : [v];

export const sumNumsInObj = (o: Record<string, number>) =>
  Object.values(o).reduce((sum, num) => sum + num, 0);

export const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export const firstCapLetter = (str: string): string => {
  return str[0].toUpperCase();
};

export const capitalize = (str: string) => {
  return firstCapLetter(str) + str.slice(1);
};

export const randomIntInRange = (len: number) =>
  Math.floor(len * Math.random());

export const shuffle = <T>(arr: T[]) => {
  const shuffled: T[] = [];
  const seenIdxs: Record<number, true> = {};

  for (let i = 0; i < arr.length; i++) {
    let randIdx = randomIntInRange(arr.length);

    while (seenIdxs[randIdx]) {
      randIdx = (randIdx + 1) % arr.length;
    }
    seenIdxs[randIdx] = true;

    shuffled.push(arr[randIdx]);
  }

  return shuffled;
};

export const pluralize = (n: number, s: string) => (n > 1 ? `${s}s` : s);

export const mapObjValues = <T, U>(
  obj: Record<string, T>,
  fn: (value: T, key: string, obj: Record<string, T>) => U
): Record<string, U> => {
  const result: Record<string, U> = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[key] = fn(obj[key], key, obj);
    }
  }
  return result;
};
