import { format, isToday, differenceInDays, startOfDay } from 'date-fns';

/**
 * Generate a random invite code for group challenges
 */
export const generateInviteCode = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

/**
 * Calculate progress percentage
 */
export const calculateProgressPercentage = (current: number, target: number): number => {
  if (target === 0) return 0;
  return Math.min(Math.round((current / target) * 100), 100);
};

/**
 * Calculate streak based on progress entries
 */
export const calculateStreak = (progressDates: Date[]): number => {
  if (progressDates.length === 0) return 0;

  // Sort dates in descending order
  const sortedDates = progressDates
    .map((date) => startOfDay(date))
    .sort((a, b) => b.getTime() - a.getTime());

  let streak = 0;
  let currentDate = startOfDay(new Date());

  for (const date of sortedDates) {
    const daysDiff = differenceInDays(currentDate, date);

    if (daysDiff === 0 || daysDiff === 1) {
      streak++;
      currentDate = date;
    } else {
      break;
    }
  }

  return streak;
};

/**
 * Check if user logged progress today
 */
export const hasLoggedToday = (progressDates: Date[]): boolean => {
  return progressDates.some((date) => isToday(date));
};

/**
 * Format date for display
 */
export const formatDate = (date: Date, formatStr: string = 'MMM d, yyyy'): string => {
  return format(date, formatStr);
};

/**
 * Format date and time for display
 */
export const formatDateTime = (date: Date): string => {
  return format(date, 'MMM d, yyyy h:mm a');
};

/**
 * Get relative time string (e.g., "2 days ago", "in 3 days")
 */
export const getRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffInDays = differenceInDays(date, now);

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Tomorrow';
  if (diffInDays === -1) return 'Yesterday';
  if (diffInDays > 0) return `In ${diffInDays} days`;
  return `${Math.abs(diffInDays)} days ago`;
};

/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Get initials from name
 */
export const getInitials = (name: string): string => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

/**
 * Format number with commas
 */
export const formatNumber = (num: number): string => {
  return num.toLocaleString();
};

/**
 * Get color class based on progress percentage
 */
export const getProgressColor = (percentage: number): string => {
  if (percentage >= 100) return 'text-success-600';
  if (percentage >= 75) return 'text-primary-600';
  if (percentage >= 50) return 'text-warning-600';
  return 'text-danger-600';
};

/**
 * Get background color class based on progress percentage
 */
export const getProgressBgColor = (percentage: number): string => {
  if (percentage >= 100) return 'bg-success-600';
  if (percentage >= 75) return 'bg-primary-600';
  if (percentage >= 50) return 'bg-warning-600';
  return 'bg-danger-600';
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Check if challenge is active
 */
export const isChallengeActive = (startDate?: Date, endDate?: Date): boolean => {
  const now = new Date();
  if (startDate && startDate > now) return false;
  if (endDate && endDate < now) return false;
  return true;
};

// Made with Bob
