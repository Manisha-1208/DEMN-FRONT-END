/**
 * Mobile-specific styles for Navbar Quick Actions
 * Used when rendering quick action menu inside MobileBottomSheet
 * Enhanced with modern design and smooth animations
 */

import { mobileTypography } from './typography';

export const mobileNavbarActionsStyles = {
    // Container with stagger animation
    container: {
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        px: 0.5,
        // Stagger animation for items
        '& > *': {
            animation: 'fadeSlideIn 0.3s ease-out forwards',
            opacity: 0,
            '@keyframes fadeSlideIn': {
                from: {
                    opacity: 0,
                    transform: 'translateX(-12px)',
                },
                to: {
                    opacity: 1,
                    transform: 'translateX(0)',
                },
            },
        },
        '& > *:nth-of-type(1)': { animationDelay: '0.03s' },
        '& > *:nth-of-type(2)': { animationDelay: '0.06s' },
        '& > *:nth-of-type(3)': { animationDelay: '0.09s' },
        '& > *:nth-of-type(4)': { animationDelay: '0.12s' },
        '& > *:nth-of-type(5)': { animationDelay: '0.15s' },
        '& > *:nth-of-type(6)': { animationDelay: '0.18s' },
    },

    // Option item - Clean with subtle depth
    option: {
        py: 2,
        px: 2.5,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        borderRadius: 2.5,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        minHeight: mobileTypography.touchTargetRecommended,
        // Touch ripple
        '&::after': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at var(--touch-x, 50%) var(--touch-y, 50%), rgba(139, 92, 246, 0.12) 0%, transparent 60%)',
            opacity: 0,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none',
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

    // Option with active/selected state
    optionActive: {
        bgcolor: 'rgba(139, 92, 246, 0.08)',
        borderLeft: '3px solid',
        borderColor: 'primary.main',
        pl: 2.25,
    },

    // Option icon container
    optionIconBox: {
        width: 42,
        height: 42,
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

    // Option text container
    optionTextContainer: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0,
        gap: 0.25,
    },

    // Option primary text
    optionText: {
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightMedium,
        color: 'text.primary',
        lineHeight: mobileTypography.lineHeightTight,
        letterSpacing: '-0.01em',
    },

    // Option secondary/subtext
    optionSubtext: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
        lineHeight: mobileTypography.lineHeightNormal,
    },

    // Divider between sections
    divider: {
        my: 1.5,
        mx: 2,
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.06), rgba(0,0,0,0.06), transparent)',
    },

    // Section header with modern styling
    sectionHeader: {
        px: 2.5,
        py: 1.25,
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightSemibold,
        color: 'text.secondary',
        textTransform: 'uppercase',
        letterSpacing: mobileTypography.trackingWidest,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        '&::after': {
            content: '""',
            flex: 1,
            height: 1,
            background: 'linear-gradient(90deg, rgba(0,0,0,0.04), transparent)',
        },
    },

    // Badge for notifications/counts - Animated
    badge: {
        ml: 'auto',
        minWidth: 24,
        height: 24,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightBold,
        background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
        color: 'white',
        boxShadow: '0 2px 8px rgba(139, 92, 246, 0.3)',
        // Subtle pulse for attention
        animation: 'badgePulse 2s ease-in-out infinite',
        '@keyframes badgePulse': {
            '0%, 100%': {
                transform: 'scale(1)',
            },
            '50%': {
                transform: 'scale(1.05)',
            },
        },
    },
    badgeMuted: {
        ml: 'auto',
        minWidth: 24,
        height: 24,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightBold,
        bgcolor: 'action.selected',
        color: 'text.secondary',
    },

    // Chevron/arrow
    chevron: {
        fontSize: 18,
        color: 'text.disabled',
        ml: 'auto',
        opacity: 0.6,
        transition: 'all 0.2s ease',
    },

    // Toggle switch wrapper
    toggleWrapper: {
        ml: 'auto',
    },

    // User profile option (special styling)
    userOption: {
        py: 2.5,
        px: 2.5,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        borderRadius: 2.5,
        bgcolor: 'action.hover',
        mb: 1,
        position: 'relative',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        '&:hover': {
            bgcolor: 'action.selected',
        },
        '&:active': {
            transform: 'scale(0.99)',
        },
    },
    userAvatar: {
        width: 48,
        height: 48,
        border: '2px solid transparent',
        // Gradient border
        background: 'linear-gradient(135deg, #8B5CF6, #EC4899) border-box',
        '&::before': {
            content: '""',
            position: 'absolute',
            inset: -2,
            borderRadius: '50%',
            padding: 2,
            background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            opacity: 0.6,
        },
    },
    userName: {
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightSemibold,
        letterSpacing: '-0.01em',
    },
    userHandle: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
    },

    // Footer actions area
    footerActions: {
        mt: 2,
        pt: 2,
        borderTop: 1,
        borderColor: 'divider',
        display: 'flex',
        gap: 1.5,
        px: 1,
    },
    footerButton: {
        flex: 1,
        py: 1.5,
        borderRadius: 2,
        fontSize: mobileTypography.bodySmall,
        fontWeight: mobileTypography.weightMedium,
    },
};

// Sheet configuration for Navbar quick actions
export const navbarActionsSheetConfig = {
    title: 'Quick Actions',
    showDragHandle: true,
    showHeader: true,
    fullHeight: false,
    snapHeight: 'auto',
    maxHeight: '80vh',
    paperSx: {
        paddingBottom: 'calc(env(safe-area-inset-bottom) + 16px)',
    },
    contentSx: {
        pb: 1,
    },
};
