const TWELVE_HOURS_IN_MS = 12 * 60 * 60 * 1000;

export function isOlderThanTwelveHours(timestamp: number, now = Date.now()): boolean {
  return Number.isFinite(timestamp) && Number.isFinite(now) && now - timestamp > TWELVE_HOURS_IN_MS;
}

export function isSameLocalDay(timestamp: number, now = Date.now()): boolean {
  const message = new Date(timestamp);
  const current = new Date(now);
  return (
    Number.isFinite(message.getTime()) &&
    Number.isFinite(current.getTime()) &&
    message.getFullYear() === current.getFullYear() &&
    message.getMonth() === current.getMonth() &&
    message.getDate() === current.getDate()
  );
}

export function formatChatTimestamp(timestamp: number, now = Date.now(), locales?: Intl.LocalesArgument): string {
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) return '';
  const time = date.toLocaleTimeString(locales, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  if (isSameLocalDay(timestamp, now) || !isOlderThanTwelveHours(timestamp, now)) return time;
  const day = date.toLocaleDateString(locales, { day: '2-digit', month: 'short' });
  return `${day} · ${time}`;
}
