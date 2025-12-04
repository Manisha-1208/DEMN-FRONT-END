/**
 * ═══════════════════════════════════════════════════════════
 * TIMEZONE-AWARE DATE UTILITIES
 * 
 * All backend timestamps are in UTC. These utilities convert
 * UTC timestamps to the user's local timezone for display.
 * ═══════════════════════════════════════════════════════════
 */

/**
 * Parse UTC timestamp string and return Date object in local timezone
 * Handles both ISO strings with 'Z' suffix and without
 * @param {string} timestamp - UTC timestamp string (e.g., "2024-12-01T12:00:00Z")
 * @returns {Date} Date object in user's local timezone
 */
export const parseUTCDate = (timestamp) => {
  if (!timestamp) return null;
  
  // If timestamp already has 'Z', new Date() will parse it as UTC
  // If it doesn't, we assume it's UTC and add 'Z' if needed
  const normalizedTimestamp = timestamp.endsWith('Z') 
    ? timestamp 
    : timestamp.includes('T') 
      ? `${timestamp}Z` 
      : timestamp;
  
  return new Date(normalizedTimestamp);
};

/**
 * Format relative time (e.g., "2h ago", "3d ago")
 * Automatically converts UTC to local timezone
 * @param {string|Date} timestamp - UTC timestamp string or Date object
 * @returns {string} Relative time string
 */
export const formatTimeAgo = (timestamp) => {
  if (!timestamp) return 'N/A';
  
  const date = typeof timestamp === 'string' 
    ? parseUTCDate(timestamp) 
    : timestamp;
  
  if (!date || isNaN(date.getTime())) return 'N/A';
  
  const now = new Date();
  const diffMs = now - date;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  // For older dates, show formatted date in local timezone
  return date.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
};

/**
 * Format date and time in user's local timezone
 * @param {string|Date} timestamp - UTC timestamp string or Date object
 * @param {object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date/time string
 */
export const formatDateTime = (timestamp, options = {}) => {
  if (!timestamp) return 'N/A';
  
  const date = typeof timestamp === 'string' 
    ? parseUTCDate(timestamp) 
    : timestamp;
  
  if (!date || isNaN(date.getTime())) return 'N/A';
  
  const defaultOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...options,
  };
  
  return date.toLocaleString(undefined, defaultOptions);
};

/**
 * Format date only (no time) in user's local timezone
 * @param {string|Date} timestamp - UTC timestamp string or Date object
 * @param {object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date string
 */
export const formatDate = (timestamp, options = {}) => {
  if (!timestamp) return 'N/A';
  
  const date = typeof timestamp === 'string' 
    ? parseUTCDate(timestamp) 
    : timestamp;
  
  if (!date || isNaN(date.getTime())) return 'N/A';
  
  const defaultOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  };
  
  return date.toLocaleDateString(undefined, defaultOptions);
};

/**
 * Format time only (no date) in user's local timezone
 * @param {string|Date} timestamp - UTC timestamp string or Date object
 * @param {object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted time string
 */
export const formatTime = (timestamp, options = {}) => {
  if (!timestamp) return 'N/A';
  
  const date = typeof timestamp === 'string' 
    ? parseUTCDate(timestamp) 
    : timestamp;
  
  if (!date || isNaN(date.getTime())) return 'N/A';
  
  const defaultOptions = {
    hour: '2-digit',
    minute: '2-digit',
    ...options,
  };
  
  return date.toLocaleTimeString(undefined, defaultOptions);
};

