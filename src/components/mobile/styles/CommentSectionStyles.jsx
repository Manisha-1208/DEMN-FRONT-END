/**
 * Mobile-specific styles for CommentSection component
 * Used when rendering comments inside MobileBottomSheet
 * Enhanced with modern design patterns and micro-interactions
 */

import { mobileTypography } from './typography';

export const mobileCommentStyles = {
    // Root container
    root: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        overflow: 'hidden',
        position: 'relative',
    },

    // Header section
    header: {
        px: 0,
        py: 1.5,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: mobileTypography.h3,
        fontWeight: mobileTypography.weightSemibold,
        letterSpacing: '-0.02em',
        display: 'flex',
        alignItems: 'center',
        gap: 1,
    },
    headerCount: {
        fontSize: mobileTypography.caption,
        fontWeight: mobileTypography.weightMedium,
        color: 'text.secondary',
        ml: 0.5,
    },

    // Comments list container
    commentsList: {
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        px: 0,
        WebkitOverflowScrolling: 'touch',
        // Smooth momentum scrolling
        scrollBehavior: 'smooth',
        overscrollBehavior: 'contain',
    },

    // Individual comment item - with enhanced card feel
    commentItem: {
        gap: 1.75,
        py: 2,
        px: 1,
        mx: -1,
        borderRadius: 2,
        transition: 'all 0.2s ease',
        position: 'relative',
        // Subtle separator
        '&:not(:last-child)::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 52,
            right: 0,
            height: 1,
            background: 'linear-gradient(90deg, rgba(0,0,0,0.06), transparent)',
        },
        // Touch feedback
        '&:active': {
            bgcolor: 'action.hover',
            transform: 'scale(0.995)',
        },
    },

    // Avatar styles - larger and with gradient ring
    avatar: {
        width: mobileTypography.avatarMedium,
        height: mobileTypography.avatarMedium,
        fontSize: mobileTypography.captionSmall,
        fontWeight: mobileTypography.weightSemibold,
        border: '2px solid transparent',
        background: 'linear-gradient(135deg, #8B5CF6, #EC4899) border-box',
        // Create gradient border effect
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
            opacity: 0.5,
        },
    },

    // Comment content container
    commentContent: {
        flex: 1,
        minWidth: 0,
    },

    // Username and meta row
    userRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        mb: 0.5,
    },
    username: {
        fontSize: mobileTypography.bodySmall,
        fontWeight: mobileTypography.weightSemibold,
        letterSpacing: '-0.01em',
        color: 'text.primary',
    },
    date: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
        opacity: 0.8,
    },
    verifiedBadge: {
        fontSize: 14,
        color: 'primary.main',
    },

    // Comment text - better readability
    commentText: {
        fontSize: mobileTypography.bodySmall,
        lineHeight: mobileTypography.lineHeightRelaxed,
        color: 'text.primary',
        wordBreak: 'break-word',
    },

    // Comment actions row
    actionsRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        mt: 1,
    },
    actionButton: {
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
        cursor: 'pointer',
        py: 0.5,
        px: 0.75,
        borderRadius: 1,
        transition: 'all 0.15s ease',
        '&:active': {
            bgcolor: 'action.selected',
            transform: 'scale(0.95)',
        },
    },
    likeButton: {
        '&.liked': {
            color: 'error.main',
        },
    },
    replyButton: {
        color: 'primary.main',
    },

    // Input form section - elevated design
    inputForm: {
        p: 2,
        flexShrink: 0,
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.default',
        // Subtle top shadow for elevation
        boxShadow: '0 -4px 20px rgba(0,0,0,0.05)',
        // Safe area for iOS
        pb: 'calc(env(safe-area-inset-bottom) + 16px)',
    },

    // AI suggestions - premium card design
    suggestionsBox: {
        mb: 2,
        p: 1.5,
        borderRadius: 2.5,
        bgcolor: 'action.hover',
        border: 1,
        borderColor: 'divider',
        // Subtle gradient background
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%)',
    },
    suggestionsLabel: {
        fontSize: mobileTypography.captionSmall,
        fontWeight: mobileTypography.weightSemibold,
        color: 'primary.main',
        mb: 1,
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
    },
    suggestionsRow: {
        display: 'flex',
        gap: 1,
        flexWrap: 'wrap',
    },
    suggestionChip: {
        height: 32,
        fontSize: mobileTypography.captionSmall,
        fontWeight: mobileTypography.weightMedium,
        borderRadius: 8,
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        transition: 'all 0.2s ease',
        '& .MuiChip-label': {
            px: 1.75,
        },
        '&:hover': {
            borderColor: 'primary.main',
            bgcolor: 'primary.main',
            color: 'white',
        },
        '&:active': {
            transform: 'scale(0.95)',
        },
    },

    // Input row - modern design
    inputRow: {
        display: 'flex',
        alignItems: 'flex-end',
        gap: 1.5,
    },
    inputAvatar: {
        width: mobileTypography.avatarSmall,
        height: mobileTypography.avatarSmall,
        fontSize: mobileTypography.captionSmall,
        flexShrink: 0,
    },
    textField: {
        '& .MuiInputBase-input': {
            fontSize: mobileTypography.input,
            py: 1.25,
            px: 1.5,
        },
        '& .MuiInputBase-root': {
            borderRadius: 3,
            bgcolor: 'action.hover',
            border: 1,
            borderColor: 'divider',
            transition: 'all 0.2s ease',
            '&:hover': {
                borderColor: 'primary.light',
            },
            '&.Mui-focused': {
                borderColor: 'primary.main',
                bgcolor: 'background.paper',
                boxShadow: '0 0 0 3px rgba(139, 92, 246, 0.1)',
            },
        },
        '& .MuiOutlinedInput-notchedOutline': {
            border: 'none',
        },
    },
    submitButton: {
        minWidth: 'auto',
        px: 2.5,
        py: 1.25,
        fontSize: mobileTypography.bodySmall,
        fontWeight: mobileTypography.weightSemibold,
        borderRadius: 2.5,
        background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
        boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
        transition: 'all 0.2s ease',
        '&:hover': {
            boxShadow: '0 6px 16px rgba(139, 92, 246, 0.4)',
        },
        '&:active': {
            transform: 'scale(0.95)',
        },
        '&.Mui-disabled': {
            background: 'action.disabledBackground',
            boxShadow: 'none',
        },
    },

    // Empty state - enhanced visuals
    emptyState: {
        py: 8,
        px: 3,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    emptyStateIcon: {
        fontSize: 56,
        mb: 2,
        opacity: 0.4,
        color: 'text.secondary',
        // Subtle animation
        animation: 'float 3s ease-in-out infinite',
        '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-8px)' },
        },
    },
    emptyStateTitle: {
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightSemibold,
        color: 'text.primary',
        mb: 0.5,
    },
    emptyStateText: {
        fontSize: mobileTypography.bodySmall,
        color: 'text.secondary',
        lineHeight: mobileTypography.lineHeightRelaxed,
        maxWidth: 240,
    },

    // Loading skeleton
    skeleton: {
        borderRadius: 1.5,
    },
    skeletonAvatar: {
        width: mobileTypography.avatarMedium,
        height: mobileTypography.avatarMedium,
        borderRadius: '50%',
    },
};
