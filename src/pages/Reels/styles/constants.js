/**
 * Reels page style constants
 * Centralized styling for consistent AI-themed aesthetics
 */

// Verification status badge configurations
export const VERIFICATION_BADGES = {
    verified: {
        text: 'Verified',
        color: 'success',
        hasIcon: true,
    },
    disputed: {
        text: 'Disputed',
        color: 'error',
        hasIcon: true,
    },
    unverified: {
        text: 'Unverified',
        color: 'default',
        hasIcon: false,
    },
    pending: {
        text: 'Pending',
        color: 'default',
        hasIcon: false,
    },
};

// Status types that should not show badges
export const HIDDEN_STATUS_TYPES = ['not_applicable', 'no_claims'];

// Animation keyframes (CSS-in-JS format)
export const KEYFRAMES = {
    pulse: {
        '0%, 100%': { opacity: 1 },
        '50%': { opacity: 0.5 },
    },
    heartBeat: {
        '0%, 100%': { transform: 'scale(1)' },
        '25%': { transform: 'scale(1.2)' },
        '50%': { transform: 'scale(0.95)' },
        '75%': { transform: 'scale(1.1)' },
    },
    blink: {
        '0%, 100%': { opacity: 1 },
        '50%': { opacity: 0.3 },
    },
    bounce: {
        '0%, 100%': { transform: 'translateY(0)' },
        '50%': { transform: 'translateY(-5px)' },
    },
};

// Glass morphism effect styles
export const glassEffect = (theme, opacity = 0.2) => ({
    bgcolor: theme.palette.background.paper,
    backdropFilter: 'blur(10px)',
    opacity,
});

// Common button styles for action buttons
export const actionButtonStyles = (theme) => ({
    bgcolor: `rgba(${theme.palette.mode === 'dark' ? '255,255,255' : '0,0,0'}, 0.1)`,
    backdropFilter: 'blur(10px)',
    '&:hover': {
        bgcolor: `rgba(${theme.palette.mode === 'dark' ? '255,255,255' : '0,0,0'}, 0.2)`,
        transform: 'scale(1.1)',
    },
});

// Icon sizes
export const ICON_SIZES = {
    small: 16,
    medium: 28,
    large: 40,
};

// Page layout constants
export const LAYOUT = {
    sidebarWidth: { xs: 0, lg: 80 },
    mobileBottomNav: 80,
    playPauseIndicatorSize: 80,
};

// Reel card gradient overlays
export const GRADIENTS = {
    topOverlay: (alpha) => `linear-gradient(to bottom, ${alpha('#000', 0.6)} 0%, transparent 100%)`,
    bottomOverlay: (alpha) => `linear-gradient(to top, ${alpha('#000', 0.8)} 0%, ${alpha('#000', 0.4)} 50%, transparent 100%)`,
    aiBackground: (theme, alpha) => `
        radial-gradient(ellipse at 0% 0%, ${alpha(theme.palette.primary.dark, 0.15)} 0%, transparent 50%),
        radial-gradient(ellipse at 100% 100%, ${alpha(theme.palette.secondary.dark, 0.15)} 0%, transparent 50%)
    `,
};

// Transition timings
export const TRANSITIONS = {
    fast: '0.2s',
    normal: '0.3s',
    slow: '0.5s',
};

// Pagination settings
export const PAGINATION = {
    pageSize: 12,
    prefetchThreshold: 3, // Prefetch when this many reels from end
};
