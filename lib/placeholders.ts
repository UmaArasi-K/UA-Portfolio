/** A value is a placeholder when it is empty or still starts with "TODO". */
export function isPlaceholder(value: string | undefined): boolean {
  return value === undefined || value.trim() === "" || value.trim().startsWith("TODO");
}

export function isFilled(value: string | undefined): value is string {
  return !isPlaceholder(value);
}
