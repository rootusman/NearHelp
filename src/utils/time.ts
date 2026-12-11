/** "2:15 PM" */
export const formatClock = (date: Date): string => {
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
};

/** "Just now", "12 mins ago", "1 day ago" */
export const formatTimeAgo = (timestamp: number): string => {
  const minutes = Math.floor((Date.now() - timestamp) / 60000);
  if (minutes < 1) {
    return 'Just now';
  }
  const [count, unit] =
    minutes < 60
      ? [minutes, 'min']
      : minutes < 1440
      ? [Math.floor(minutes / 60), 'hour']
      : [Math.floor(minutes / 1440), 'day'];
  return `${count} ${unit}${count === 1 ? '' : 's'} ago`;
};
