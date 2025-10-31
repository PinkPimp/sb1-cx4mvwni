export function formatDistanceToNow(date: Date): string {
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMs < 0) {
    return 'Started';
  }

  if (diffMins < 60) {
    return `in ${diffMins}m`;
  }

  if (diffHours < 24) {
    return `in ${diffHours}h`;
  }

  return `in ${diffDays}d`;
}
