export function formatChatListDayLabel(
  referenceEpoch: number,
  nowEpoch: number = Date.now(),
  locale?: string
): string {
  const date = new Date(referenceEpoch);
  const now = new Date(nowEpoch);
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  if (date.toDateString() === now.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    year: date.getFullYear() === now.getFullYear() ? undefined : "numeric",
  });
}
