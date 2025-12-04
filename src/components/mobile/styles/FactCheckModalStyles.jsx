/**
 * Mobile-specific styles for FactCheckModal component
 * Used when rendering fact-check results inside MobileBottomSheet
 * Enhanced with modern glassmorphism and premium animations
 */

import { mobileTypography } from './typography';

export const mobileFactCheckStyles = {
    // Header section - with gradient accent
    header: {
        px: 2.5,
        py: 2,
        flexShrink: 0,
        borderBottom: 1,
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        // Subtle gradient line
        '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 24,
            right: 24,
            height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.2), transparent)',
        },
    },
    headerTitle: {
        fontSize: mobileTypography.h2,
        fontWeight: mobileTypography.weightBold,
        letterSpacing: '-0.02em',
        display: 'flex',
        alignItems: 'center',
        gap: 1,
    },
    headerIcon: {
        fontSize: 24,
        color: 'primary.main',
    },
    headerSubtitle: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
        mt: 0.25,
    },

    // Main content container
    content: {
        flex: 1,
        overflow: 'auto',
        minHeight: 0,
        px: 2,
        py: 2.5,
        WebkitOverflowScrolling: 'touch',
        scrollBehavior: 'smooth',
    },

    // Verdict section - Hero card design
    verdictBox: {
        p: 2.5,
        borderRadius: 3,
        mb: 3,
        position: 'relative',
        overflow: 'hidden',
        // Dynamic gradient based on verdict
        '&.verdict-true': {
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
        },
        '&.verdict-false': {
            background: 'linear-gradient(135deg, rgba(244, 63, 94, 0.15) 0%, rgba(244, 63, 94, 0.05) 100%)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
        },
        '&.verdict-partial': {
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(245, 158, 11, 0.05) 100%)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
        },
        '&.verdict-unknown': {
            background: 'linear-gradient(135deg, rgba(107, 114, 128, 0.15) 0%, rgba(107, 114, 128, 0.05) 100%)',
            border: '1px solid rgba(107, 114, 128, 0.3)',
        },
        // Decorative pattern
        '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            right: 0,
            width: 100,
            height: 100,
            opacity: 0.1,
            background: 'radial-gradient(circle at top right, currentColor 0%, transparent 70%)',
        },
    },
    verdictLabel: {
        fontSize: mobileTypography.label,
        textTransform: 'uppercase',
        letterSpacing: mobileTypography.trackingWidest,
        fontWeight: mobileTypography.weightBold,
        mb: 0.75,
        opacity: 0.8,
    },
    verdictText: {
        fontSize: mobileTypography.h1,
        fontWeight: mobileTypography.weightExtrabold,
        letterSpacing: '-0.03em',
        lineHeight: 1.2,
    },
    verdictIcon: {
        fontSize: 48,
        position: 'absolute',
        top: 16,
        right: 16,
        opacity: 0.2,
    },

    // Score/Confidence indicator - Modern progress design
    scoreBox: {
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        mb: 2.5,
        p: 2,
        borderRadius: 2,
        bgcolor: 'action.hover',
    },
    scoreCircle: {
        width: 56,
        height: 56,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        // Circular progress ring
        '&::before': {
            content: '""',
            position: 'absolute',
            inset: 2,
            borderRadius: '50%',
            border: '3px solid',
            borderColor: 'divider',
        },
    },
    scoreLabel: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        fontWeight: mobileTypography.weightMedium,
    },
    scoreValue: {
        fontSize: mobileTypography.h3,
        fontWeight: mobileTypography.weightBold,
    },
    scoreDescription: {
        fontSize: mobileTypography.caption,
        color: 'text.secondary',
        lineHeight: mobileTypography.lineHeightNormal,
    },

    // Analysis sections - Card-based design
    analysisSection: {
        mb: 3,
    },
    analysisSectionHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        mb: 1.5,
    },
    analysisSectionTitle: {
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightSemibold,
        letterSpacing: '-0.01em',
    },
    analysisSectionIcon: {
        fontSize: mobileTypography.iconSmall,
        color: 'primary.main',
    },
    analysisText: {
        fontSize: mobileTypography.bodySmall,
        lineHeight: mobileTypography.lineHeightLoose,
        color: 'text.secondary',
    },
    analysisCard: {
        p: 2,
        borderRadius: 2,
        bgcolor: 'action.hover',
        border: 1,
        borderColor: 'divider',
    },

    // Claims list - Interactive cards
    claimsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
    },
    claimItem: {
        p: 2,
        borderRadius: 2.5,
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.2s ease',
        // Status indicator bar
        '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 4,
            borderRadius: '4px 0 0 4px',
        },
        '&.claim-verified::before': {
            background: 'linear-gradient(180deg, #10B981, #059669)',
        },
        '&.claim-false::before': {
            background: 'linear-gradient(180deg, #F43F5E, #E11D48)',
        },
        '&.claim-partial::before': {
            background: 'linear-gradient(180deg, #F59E0B, #D97706)',
        },
        '&.claim-unverified::before': {
            background: 'linear-gradient(180deg, #6B7280, #4B5563)',
        },
        '&:active': {
            transform: 'scale(0.99)',
            bgcolor: 'action.hover',
        },
    },
    claimHeader: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 1,
        mb: 1,
    },
    claimText: {
        fontSize: mobileTypography.bodySmall,
        lineHeight: mobileTypography.lineHeightRelaxed,
        fontWeight: mobileTypography.weightMedium,
        flex: 1,
    },
    claimStatus: {
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightBold,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        px: 1.5,
        py: 0.5,
        borderRadius: 1,
        flexShrink: 0,
    },
    claimExplanation: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
        lineHeight: mobileTypography.lineHeightRelaxed,
        mt: 1,
        pl: 2,
        borderLeft: '2px solid',
        borderColor: 'divider',
    },

    // Sources section - Clean list design
    sourcesSection: {
        mt: 3,
        pt: 2.5,
        borderTop: 1,
        borderColor: 'divider',
    },
    sourcesSectionTitle: {
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightBold,
        color: 'text.secondary',
        mb: 1.5,
        textTransform: 'uppercase',
        letterSpacing: mobileTypography.trackingWidest,
        display: 'flex',
        alignItems: 'center',
        gap: 0.75,
    },
    sourcesList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
    },
    sourceItem: {
        fontSize: mobileTypography.captionSmall,
        py: 1,
        px: 1.5,
        borderRadius: 1.5,
        bgcolor: 'action.hover',
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        transition: 'all 0.15s ease',
        '&:active': {
            bgcolor: 'action.selected',
        },
    },
    sourceIcon: {
        fontSize: 16,
        color: 'text.secondary',
        flexShrink: 0,
    },
    sourceLink: {
        fontSize: mobileTypography.captionSmall,
        color: 'primary.main',
        textDecoration: 'none',
        fontWeight: mobileTypography.weightMedium,
        flex: 1,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        '&:active': {
            textDecoration: 'underline',
        },
    },
    sourceChevron: {
        fontSize: 16,
        color: 'text.secondary',
        opacity: 0.5,
    },

    // Loading state - Animated skeleton
    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        gap: 2.5,
    },
    loadingSpinner: {
        width: 48,
        height: 48,
        // Use a gradient spinner
        '& .MuiCircularProgress-circle': {
            stroke: 'url(#gradient)',
        },
    },
    loadingText: {
        fontSize: mobileTypography.body,
        color: 'text.secondary',
        fontWeight: mobileTypography.weightMedium,
    },
    loadingSubtext: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.disabled',
    },

    // Error state - Clean error card
    errorContainer: {
        textAlign: 'center',
        py: 6,
        px: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    errorIconBox: {
        width: 72,
        height: 72,
        borderRadius: '50%',
        bgcolor: 'error.main',
        opacity: 0.1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mb: 2,
        position: 'relative',
        '&::before': {
            content: '""',
            position: 'absolute',
            inset: -4,
            borderRadius: '50%',
            border: '2px dashed',
            borderColor: 'error.main',
            opacity: 0.3,
        },
    },
    errorIcon: {
        fontSize: 36,
        color: 'error.main',
    },
    errorTitle: {
        fontSize: mobileTypography.h3,
        fontWeight: mobileTypography.weightSemibold,
        color: 'text.primary',
        mb: 0.75,
    },
    errorText: {
        fontSize: mobileTypography.bodySmall,
        color: 'text.secondary',
        lineHeight: mobileTypography.lineHeightRelaxed,
        maxWidth: 280,
    },
    retryButton: {
        mt: 2.5,
        borderRadius: 2,
        px: 3,
        py: 1.25,
    },
};
