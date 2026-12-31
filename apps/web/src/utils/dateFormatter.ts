export function formatDate(dateString?: string | null): string {
  if (!dateString) return ""
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  }
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", options)
}
