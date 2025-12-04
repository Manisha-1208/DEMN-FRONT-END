/**
 * Mobile-specific styles for Feed Create Menu
 * Used when rendering create options inside MobileBottomSheet on Feed page
 * Enhanced with vibrant gradients and engaging micro-interactions
 */

import { mobileTypography } from './typography';

export const mobileFeedCreateStyles = {
    // Container with staggered animation
    container: {
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        px: 1,
        py: 1,
        // Stagger animation
        '& > *': {
            animation: 'scaleIn 0.35s ease-out forwards',
            opacity: 0,
            '@keyframes scaleIn': {
                from: {
                    opacity: 0,
                    transform: 'scale(0.95) translateY(10px)',
                },
                to: {
                    opacity: 1,
                    transform: 'scale(1) translateY(0)',
                },
            },
        },
        '& > *:nth-of-type(1)': { animationDelay: '0.05s' },
        '& > *:nth-of-type(2)': { animationDelay: '0.1s' },
        '& > *:nth-of-type(3)': { animationDelay: '0.15s' },
        '& > *:nth-of-type(4)': { animationDelay: '0.2s' },
    },

    // Option item - Card-like with gradient accents
    option: {
        py: 2.5,
        px: 2.5,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 2,
        borderRadius: 3,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        bgcolor: 'action.hover',
        border: '1px solid',
        borderColor: 'transparent',
        // Hover gradient border effect
        '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            padding: 1,
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3))',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            opacity: 0,
            transition: 'opacity 0.25s ease',
        },
        '&:hover': {
            bgcolor: 'background.paper',
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 24px rgba(139, 92, 246, 0.12)',
            '&::before': {
                opacity: 1,
            },
        },
        '&:active': {
            transform: 'translateY(0) scale(0.98)',
            boxShadow: '0 4px 12px rgba(139, 92, 246, 0.1)',
        },
    },

    // Option icon container - Gradient background
    optionIconBox: {
        width: 52,
        height: 52,
        borderRadius: 2.5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        position: 'relative',
        // Default gradient (can be overridden per option)
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(236, 72, 153, 0.15) 100%)',
        transition: 'all 0.25s ease',
        // Icon glow on hover
        '&::after': {
            content: '""',
            position: 'absolute',
            inset: -4,
            borderRadius: 3,
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 70%)',
            opacity: 0,
            transition: 'opacity 0.25s ease',
        },
    },

    // Specific icon box variants for different create types
    iconBoxPost: {
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.08) 100%)',
    },
    iconBoxReel: {
        background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(236, 72, 153, 0.08) 100%)',
    },
    iconBoxStory: {
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0.08) 100%)',
    },
    iconBoxLive: {
        background: 'linear-gradient(135deg, rgba(244, 63, 94, 0.2) 0%, rgba(244, 63, 94, 0.08) 100%)',
    },

    // Option icon
    optionIcon: {
        fontSize: mobileTypography.iconLarge,
        transition: 'all 0.25s ease',
    },
    iconColorPost: {
        color: '#8B5CF6',
    },
    iconColorReel: {
        color: '#EC4899',
    },
    iconColorStory: {
        color: '#3B82F6',
    },
    iconColorLive: {
        color: '#F43F5E',
    },

    // Option text container
    optionTextContainer: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0,
        gap: 0.5,
    },

    // Option primary text
    optionText: {
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightSemibold,
        color: 'text.primary',
        lineHeight: mobileTypography.lineHeightTight,
        letterSpacing: '-0.01em',
    },

    // Option secondary/subtext
    optionSubtext: {
        fontSize: mobileTypography.caption,
        color: 'text.secondary',
        lineHeight: mobileTypography.lineHeightNormal,
    },

    // Quick action chip/badge
    quickActionChip: {
        height: 24,
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightSemibold,
        mt: 1,
        alignSelf: 'flex-start',
        background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
        color: 'white',
        border: 'none',
        '& .MuiChip-label': {
            px: 1.5,
        },
    },

    // New/Beta badge
    newBadge: {
        fontSize: mobileTypography.micro,
        fontWeight: mobileTypography.weightBold,
        px: 1,
        py: 0.25,
        borderRadius: 1,
        background: 'linear-gradient(135deg, #10B981, #059669)',
        color: 'white',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        ml: 1,
    },

    // Section divider with label
    divider: {
        my: 2,
        mx: 1,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        '&::before, &::after': {
            content: '""',
            flex: 1,
            height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)',
        },
    },

    // Section header
    sectionHeader: {
        px: 2,
        py: 1.5,
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightSemibold,
        color: 'text.secondary',
        textTransform: 'uppercase',
        letterSpacing: mobileTypography.trackingWidest,
        display: 'flex',
        alignItems: 'center',
        gap: 1,
    },

    // Arrow/chevron indicator
    chevron: {
        fontSize: 18,
        color: 'text.disabled',
        ml: 'auto',
        transition: 'all 0.2s ease',
    },
};

// Sheet configuration for Feed create menu
export const feedCreateSheetConfig = {
    title: 'Create',
    showDragHandle: true,
    showHeader: true,
    fullHeight: false,
    snapHeight: 'auto',
    paperSx: {
        paddingBottom: 'calc(env(safe-area-inset-bottom) + 20px)',
        maxHeight: '70vh',
    },
    contentSx: {
        pb: 2,
    },
};
