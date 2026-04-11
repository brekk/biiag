export const isEmpty = (x: string) => x === "";

export const isNonEmptyArray = (value: unknown): value is unknown[] =>
  Array.isArray(value) && value.length > 0;

export type BlemInstance = (e: string, m?: string | string[]) => string;

export const blem = (b: string) => (e: string, m?: string | string[]) => {
  const base = b;
  const el = !isEmpty(e) ? `__` + e : ``;
  if (typeof m === "string") {
    m = [m];
  }
  if (isNonEmptyArray(m)) {
    const ms = m
      .filter((z) => !isEmpty(z))
      .map((n) => {
        const _n = "--" + n;
        return base + el + _n;
      });
    return [base + el, ...ms].join(" ");
  }
  return base + el;
};

export default blem;
