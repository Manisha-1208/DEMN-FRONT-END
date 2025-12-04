/**
 * Utility functions for Reels page
 */
import { VERIFICATION_BADGES, HIDDEN_STATUS_TYPES } from '../styles/constants';

/**
 * Check if a verification status should display a badge
 * @param {string} status - The verification status
 * @returns {boolean}
 */
export const shouldShowVerificationBadge = (status) => {
    if (!status) return false;
    return !HIDDEN_STATUS_TYPES.includes(status);
};

/**
 * Get badge configuration for a verification status
 * @param {string} status - The verification status
 * @returns {Object|null}
 */
export const getBadgeConfig = (status) => {
    if (!shouldShowVerificationBadge(status)) return null;
    return VERIFICATION_BADGES[status] || VERIFICATION_BADGES.unverified;
};

/**
 * Format count for display (e.g., 1000 -> 1K)
 * @param {number} count - The count to format
 * @returns {string}
 */
export const formatCount = (count) => {
    if (!count || count === 0) return '0';
    if (count < 1000) return count.toString();
    if (count < 1000000) return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}K`;
    return `${(count / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
};

/**
 * Generate share URL for a reel
 * @param {string} reelId - The reel ID
 * @returns {string}
 */
export const generateShareUrl = (reelId) => {
    return `${window.location.origin}/reel/${reelId}`;
};

/**
 * Share content using Web Share API or fallback to clipboard
 * @param {Object} shareData - Data to share
 * @param {Function} onFallback - Callback when using clipboard fallback
 * @returns {Promise<boolean>} - Whether share was successful
 */
export const shareContent = async (shareData, onFallback) => {
    try {
        if (navigator.share) {
            await navigator.share(shareData);
            return true;
        }
        // Fallback to clipboard
        await navigator.clipboard.writeText(shareData.url);
        if (onFallback) onFallback();
        return true;
    } catch (err) {
        console.error('Failed to share:', err);
        return false;
    }
};

/**
 * Determine visible progress indicators based on current index
 * @param {Array} items - All items
 * @param {number} currentIndex - Current active index
 * @param {number} visibleCount - Number of indicators to show (default 5)
 * @returns {Array} - Array of indices to display
 */
export const getVisibleProgressIndices = (items, currentIndex, visibleCount = 5) => {
    const halfVisible = Math.floor(visibleCount / 2);
    const start = Math.max(0, currentIndex - halfVisible);
    const end = Math.min(items.length, start + visibleCount);
    
    return Array.from({ length: end - start }, (_, i) => start + i);
};

/**
 * Calculate optimal video dimensions maintaining aspect ratio
 * @param {number} containerWidth - Container width
 * @param {number} containerHeight - Container height
 * @param {number} aspectRatio - Video aspect ratio (default 9/16 for vertical)
 * @returns {Object} - { width, height }
 */
export const calculateVideoDimensions = (containerWidth, containerHeight, aspectRatio = 9 / 16) => {
    const containerRatio = containerWidth / containerHeight;
    
    if (containerRatio > aspectRatio) {
        // Container is wider than video
        return {
            width: containerHeight * aspectRatio,
            height: containerHeight,
        };
    }
    // Container is taller than video
    return {
        width: containerWidth,
        height: containerWidth / aspectRatio,
    };
};
