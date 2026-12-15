/** A value counts as missing when it is undefined or blank. */
export function isPlaceholder(value: string | undefined): boolean {
  return value === undefined || value.trim() === "";
}

export function isFilled(value: string | undefined): value is string {
  return !isPlaceholder(value);
}
