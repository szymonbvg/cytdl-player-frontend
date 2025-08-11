export function getFormattedDate(createdAt: number) {
  const date = new Date(createdAt);
  return date.toISOString().split("T")[0];
}
