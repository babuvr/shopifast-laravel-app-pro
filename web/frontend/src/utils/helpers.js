import { formatDistanceToNow, parseISO, format } from 'date-fns';

export const formatDate = (createdAt) => {
  const date = parseISO(createdAt); // Convert the string to a Date object
  const now = new Date();

  // If the date is more than 1 day ago, use a standard format
  if (now - date > 24 * 2 * 60 * 60 * 1000) {
    return format(date, 'MMM dd, yyyy'); // e.g., "Oct 05, 2023"
  }

  // Otherwise, use "X time ago" format
  return formatDistanceToNow(date, { addSuffix: true }); // e.g., "2 hours ago"
};
