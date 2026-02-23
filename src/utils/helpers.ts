/**
 * Formats a Date object to YYYY-MM-DD string format.
 * @param date - The date to format
 * @returns The formatted date string in YYYY-MM-DD format
 */
export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

/**
 * Converts a text string to a URL-friendly slug.
 * Converts to lowercase, replaces spaces with hyphens, and removes special characters.
 * @param text - The text to convert to a slug
 * @returns The slugified string containing only lowercase letters, numbers, and hyphens
 */
export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

/**
 * Truncates a string to a specified length and adds "..." suffix if truncated.
 * @param str - The string to truncate
 * @param length - The maximum length of the output string (including the "..." suffix)
 * @returns The truncated string with "..." suffix, or the original string if shorter than length
 */
export function truncate(str: string, length: number): string {
  if (str.length <= length) {
    return str;
  }
  return str.slice(0, length - 3) + "...";
}