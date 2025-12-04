/**
 * Platform Stats - Utility Functions
 * Helper functions for data formatting and calculations
 */

/**
 * Format large numbers with K, M, B suffixes
 * @param {number} num - Number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  
  const absNum = Math.abs(num);
  
  if (absNum >= 1e9) {
    return (num / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
  }
  if (absNum >= 1e6) {
    return (num / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (absNum >= 1e3) {
    return (num / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  
  return num.toLocaleString();
};

/**
 * Format percentage with specified decimals
 * @param {number} value - Percentage value
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted percentage string
 */
export const formatPercentage = (value, decimals = 1) => {
  if (value === null || value === undefined) return '0%';
  return `${value.toFixed(decimals)}%`;
};

/**
 * Calculate percentage from two numbers
 * @param {number} part - The part value
 * @param {number} total - The total value
 * @returns {number} Percentage value
 */
export const calculatePercentage = (part, total) => {
  if (!total || total === 0) return 0;
  return (part / total) * 100;
};

/**
 * Get color based on verification status
 * @param {string} status - Verification status
 * @returns {string} MUI color token
 */
export const getStatusColor = (status) => {
  const colorMap = {
    verified: 'success',
    disputed: 'error',
    unverified: 'warning',
    pending: 'info',
    no_claims: 'info',
    personal: 'secondary',
    not_applicable: 'default',
  };
  return colorMap[status] || 'default';
};

/**
 * Get icon name based on verification status
 * @param {string} status - Verification status
 * @returns {string} Icon name
 */
export const getStatusIcon = (status) => {
  const iconMap = {
    verified: 'CheckCircle',
    disputed: 'Error',
    unverified: 'HelpOutline',
    pending: 'Schedule',
    no_claims: 'Info',
    personal: 'Person',
    not_applicable: 'Remove',
  };
  return iconMap[status] || 'Info';
};

/**
 * Format time ago from date
 * Automatically converts UTC timestamps to user's local timezone
 * @param {string|Date} date - UTC timestamp string or Date object
 * @returns {string} Time ago string
 */
export const formatTimeAgo = (date) => {
  if (!date) return 'N/A';
  
  // ─── TIMEZONE CONVERSION ─── Parse UTC timestamp and convert to user's local timezone
  const normalizedTimestamp = typeof date === 'string' && !date.endsWith('Z') && date.includes('T')
    ? `${date}Z`
    : date;
  
  const now = new Date();
  const past = new Date(normalizedTimestamp);
  
  if (isNaN(past.getTime())) return 'N/A';
  
  const diffMs = now - past;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  // For older dates, show formatted date in user's local timezone
  return past.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: past.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
};

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

/**
 * Generate gradient based on theme mode
 * @param {string} mode - 'light' or 'dark'
 * @param {string} type - Gradient type
 * @returns {string} CSS gradient string
 */
export const getThemeGradient = (mode, type = 'primary') => {
  const gradients = {
    light: {
      primary: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
      secondary: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
      success: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
    },
    dark: {
      primary: 'linear-gradient(135deg, #A78BFA 0%, #F472B6 100%)',
      secondary: 'linear-gradient(135deg, #60A5FA 0%, #22D3EE 100%)',
      success: 'linear-gradient(135deg, #34D399 0%, #6EE7B7 100%)',
    },
  };
  
  return gradients[mode]?.[type] || gradients.light.primary;
};

/**
 * Interpolate between two colors
 * @param {string} color1 - Start color (hex)
 * @param {string} color2 - End color (hex)
 * @param {number} factor - Interpolation factor (0-1)
 * @returns {string} Interpolated color (hex)
 */
export const interpolateColor = (color1, color2, factor) => {
  const hex = (x) => {
    const hexStr = x.toString(16);
    return hexStr.length === 1 ? '0' + hexStr : hexStr;
  };
  
  const r1 = Number.parseInt(color1.slice(1, 3), 16);
  const g1 = Number.parseInt(color1.slice(3, 5), 16);
  const b1 = Number.parseInt(color1.slice(5, 7), 16);
  
  const r2 = Number.parseInt(color2.slice(1, 3), 16);
  const g2 = Number.parseInt(color2.slice(3, 5), 16);
  const b2 = Number.parseInt(color2.slice(5, 7), 16);
  
  const r = Math.round(r1 + factor * (r2 - r1));
  const g = Math.round(g1 + factor * (g2 - g1));
  const b = Math.round(b1 + factor * (b2 - b1));
  
  return `#${hex(r)}${hex(g)}${hex(b)}`;
};

/**
 * Get ordinal suffix for number
 * @param {number} n - Number
 * @returns {string} Number with ordinal suffix
 */
export const getOrdinal = (n) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export default {
  formatNumber,
  formatPercentage,
  calculatePercentage,
  getStatusColor,
  getStatusIcon,
  formatTimeAgo,
  truncateText,
  getThemeGradient,
  interpolateColor,
  getOrdinal,
  debounce,
};
