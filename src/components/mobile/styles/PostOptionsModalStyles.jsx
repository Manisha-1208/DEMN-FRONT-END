/**
 * Mobile-specific styles for PostOptionsModal component
 * Used when rendering post/reel options inside MobileBottomSheet
 * Enhanced with smooth animations and premium touch interactions
 */

import { mobileTypography } from './typography';

export const mobilePostOptionsStyles = {
    // Container with smooth stagger animation
    container: {
        py: 1,
        // Stagger animation for children
        '& > *': {
            animation: 'slideInUp 0.3s ease-out forwards',
            opacity: 0,
            '@keyframes slideInUp': {
                from: {
                    opacity: 0,
                    transform: 'translateY(12px)',
                },
                to: {
                    opacity: 1,
                    transform: 'translateY(0)',
                },
            },
        },
        '& > *:nth-of-type(1)': { animationDelay: '0.05s' },
        '& > *:nth-of-type(2)': { animationDelay: '0.1s' },
        '& > *:nth-of-type(3)': { animationDelay: '0.15s' },
        '& > *:nth-of-type(4)': { animationDelay: '0.2s' },
        '& > *:nth-of-type(5)': { animationDelay: '0.25s' },
        '& > *:nth-of-type(6)': { animationDelay: '0.3s' },
    },

    // Option item - Enhanced touch target
    option: {
        py: 2,
        px: 2.5,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        minHeight: mobileTypography.touchTargetRecommended,
        borderRadius: 2,
        mx: 0.5,
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        // Touch ripple effect
        '&::after': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at var(--touch-x, 50%) var(--touch-y, 50%), rgba(139, 92, 246, 0.15) 0%, transparent 60%)',
            opacity: 0,
            transition: 'opacity 0.3s ease',
        },
        '&:hover': {
            bgcolor: 'action.hover',
        },
        '&:active': {
            bgcolor: 'action.selected',
            transform: 'scale(0.98)',
            '&::after': {
                opacity: 1,
            },
        },
    },

    // Option with danger styling
    optionDanger: {
        py: 2,
        px: 2.5,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        minHeight: mobileTypography.touchTargetRecommended,
        borderRadius: 2,
        mx: 0.5,
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        position: 'relative',
        '&:hover': {
            bgcolor: 'rgba(244, 63, 94, 0.08)',
        },
        '&:active': {
            bgcolor: 'rgba(244, 63, 94, 0.15)',
            transform: 'scale(0.98)',
        },
    },

    // Option icon container
    optionIconBox: {
        width: 44,
        height: 44,
        borderRadius: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'action.hover',
        flexShrink: 0,
        transition: 'all 0.2s ease',
    },

    // Option icon
    optionIcon: {
        fontSize: mobileTypography.iconMedium,
        color: 'text.secondary',
        transition: 'all 0.2s ease',
    },
    optionIconDanger: {
        fontSize: mobileTypography.iconMedium,
        color: 'error.main',
    },

    // Option text container
    optionTextBox: {
        flex: 1,
        minWidth: 0,
    },

    // Option text
    optionText: {
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightMedium,
        letterSpacing: '-0.01em',
        color: 'text.primary',
    },
    optionTextDanger: {
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightMedium,
        letterSpacing: '-0.01em',
        color: 'error.main',
    },
    optionSubtext: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
        mt: 0.25,
        lineHeight: mobileTypography.lineHeightNormal,
    },

    // Chevron/arrow indicator
    optionChevron: {
        fontSize: 18,
        color: 'text.disabled',
        ml: 'auto',
        opacity: 0.5,
    },

    // Divider with gradient
    divider: {
        my: 1,
        mx: 2,
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)',
    },

    // Section labels with modern styling
    sectionLabel: {
        px: 2.5,
        py: 1.5,
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightSemibold,
        color: 'text.secondary',
        textTransform: 'uppercase',
        letterSpacing: mobileTypography.trackingWidest,
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        '&::after': {
            content: '""',
            flex: 1,
            height: 1,
            background: 'linear-gradient(90deg, rgba(0,0,0,0.06), transparent)',
        },
    },

    // Badge for notifications/status
    badge: {
        ml: 'auto',
        minWidth: 22,
        height: 22,
        borderRadius: 11,
        bgcolor: 'primary.main',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightBold,
    },

    // Toggle/Switch style option
    toggleOption: {
        py: 2,
        px: 2.5,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        minHeight: mobileTypography.touchTargetRecommended,
        borderRadius: 2,
        mx: 0.5,
    },
};

// Desktop styles for comparison - used when not on mobile
export const desktopPostOptionsStyles = {
    dialogPaper: {
        borderRadius: 4,
        m: 2,
        maxWidth: 420,
        boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
        overflow: 'hidden',
    },
    closeButton: {
        position: 'absolute',
        right: 12,
        top: 12,
        color: 'text.secondary',
        opacity: 0.7,
        zIndex: 1,
        transition: 'all 0.2s ease',
        '&:hover': {
            opacity: 1,
            bgcolor: 'action.hover',
            transform: 'rotate(90deg)',
        },
    },
    dialogTitle: {
        fontSize: '1.25rem',
        fontWeight: 700,
        p: 3,
        pr: 6,
        textAlign: 'center',
        letterSpacing: '-0.02em',
    },
    listItem: {
        py: 2,
        px: 3,
        transition: 'all 0.15s ease',
        '&:hover': {
            bgcolor: 'action.hover',
        },
        '&:active': {
            bgcolor: 'action.selected',
        },
    },
    listItemIcon: {
        minWidth: 44,
    },
};
