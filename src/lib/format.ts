/** "2026-11-30" -> "Nov 30, 2026" (fixed format, timezone-safe) */
export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });
}
