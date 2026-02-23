/**
 * Formats a Date object to ISO date string (YYYY-MM-DD format)
 * @param date - The Date object to format
 * @returns The formatted date string in YYYY-MM-DD format
 */
export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

/**
 * Converts a string to a URL-friendly slug
 * @param text - The text to slugify
 * @returns A lowercase slug with spaces replaced by hyphens and special characters removed
 */
export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

/**
 * Truncates a string to a specified length and adds "..." suffix if truncated
 * @param text - The text to truncate
 * @param maxLength - The maximum length of the string (including the "..." suffix)
 * @returns The truncated string with "..." suffix if it exceeds maxLength, otherwise the original string
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength - 3) + "...";
}