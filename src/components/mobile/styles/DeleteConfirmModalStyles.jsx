/**
 * Mobile-specific styles for DeleteConfirmModal component
 * Used when rendering delete confirmation inside MobileBottomSheet
 * Enhanced with dramatic animations and clear visual hierarchy
 */

import { mobileTypography } from './typography';

export const mobileDeleteConfirmStyles = {
    // Main content container - centered dramatic layout
    content: {
        textAlign: 'center',
        py: 4,
        px: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },

    // Icon container - Animated warning display
    iconContainer: {
        display: 'flex',
        justifyContent: 'center',
        mb: 3,
    },
    iconBox: {
        width: 88,
        height: 88,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        // Gradient background
        background: 'linear-gradient(135deg, rgba(244, 63, 94, 0.15) 0%, rgba(244, 63, 94, 0.08) 100%)',
        // Pulse animation
        animation: 'dangerPulse 2s ease-in-out infinite',
        '@keyframes dangerPulse': {
            '0%, 100%': {
                boxShadow: '0 0 0 0 rgba(244, 63, 94, 0.2), 0 0 20px rgba(244, 63, 94, 0.1)',
            },
            '50%': {
                boxShadow: '0 0 0 12px rgba(244, 63, 94, 0), 0 0 30px rgba(244, 63, 94, 0.2)',
            },
        },
        // Outer dashed ring
        '&::before': {
            content: '""',
            position: 'absolute',
            inset: -6,
            borderRadius: '50%',
            border: '2px dashed rgba(244, 63, 94, 0.3)',
            animation: 'spin 20s linear infinite',
            '@keyframes spin': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' },
            },
        },
        // Inner highlight
        '&::after': {
            content: '""',
            position: 'absolute',
            top: '10%',
            left: '15%',
            right: '15%',
            height: '25%',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.2) 0%, transparent 70%)',
        },
    },
    icon: {
        fontSize: 44,
        color: 'error.main',
        zIndex: 1,
        // Shake animation on mount
        animation: 'shake 0.5s ease-in-out',
        '@keyframes shake': {
            '0%, 100%': { transform: 'rotate(0)' },
            '20%': { transform: 'rotate(-8deg)' },
            '40%': { transform: 'rotate(8deg)' },
            '60%': { transform: 'rotate(-4deg)' },
            '80%': { transform: 'rotate(4deg)' },
        },
    },

    // Title - Bold and clear
    title: {
        fontSize: mobileTypography.h1,
        fontWeight: mobileTypography.weightBold,
        color: 'text.primary',
        mb: 1.5,
        letterSpacing: '-0.025em',
        lineHeight: 1.2,
    },

    // Description message - Softer, supportive text
    message: {
        fontSize: mobileTypography.body,
        color: 'text.secondary',
        lineHeight: mobileTypography.lineHeightRelaxed,
        mb: 4,
        maxWidth: 320,
        mx: 'auto',
    },

    // Warning callout box
    warningBox: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1.5,
        p: 2,
        mb: 3,
        borderRadius: 2,
        bgcolor: 'rgba(245, 158, 11, 0.1)',
        border: '1px solid rgba(245, 158, 11, 0.3)',
        textAlign: 'left',
    },
    warningIcon: {
        fontSize: 20,
        color: 'warning.main',
        mt: 0.25,
        flexShrink: 0,
    },
    warningText: {
        fontSize: mobileTypography.captionSmall,
        color: 'warning.dark',
        lineHeight: mobileTypography.lineHeightRelaxed,
    },

    // Button container
    buttonContainer: {
        width: '100%',
        px: 1,
    },
    buttonStack: {
        spacing: 1.5,
        width: '100%',
    },

    // Delete button - Prominent danger action
    deleteButton: {
        py: 1.75,
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightSemibold,
        borderRadius: 3,
        background: 'linear-gradient(135deg, #F43F5E 0%, #E11D48 100%)',
        boxShadow: '0 4px 16px rgba(244, 63, 94, 0.35)',
        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        letterSpacing: '-0.01em',
        textTransform: 'none',
        '&:hover': {
            background: 'linear-gradient(135deg, #E11D48 0%, #BE123C 100%)',
            boxShadow: '0 6px 24px rgba(244, 63, 94, 0.45)',
            transform: 'translateY(-1px)',
        },
        '&:active': {
            transform: 'translateY(0) scale(0.98)',
            boxShadow: '0 2px 8px rgba(244, 63, 94, 0.35)',
        },
        '&.Mui-disabled': {
            background: 'action.disabledBackground',
            boxShadow: 'none',
        },
    },

    // Cancel button - Subtle secondary action
    cancelButton: {
        py: 1.5,
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightMedium,
        borderRadius: 3,
        color: 'text.secondary',
        bgcolor: 'transparent',
        border: '2px solid',
        borderColor: 'divider',
        transition: 'all 0.2s ease',
        textTransform: 'none',
        '&:hover': {
            borderColor: 'text.secondary',
            bgcolor: 'action.hover',
        },
        '&:active': {
            transform: 'scale(0.98)',
        },
    },

    // Loading state spinner
    loadingSpinner: {
        width: 20,
        height: 20,
        border: '2px solid rgba(255,255,255,0.3)',
        borderTopColor: 'white',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
    },

    // Confirm input for high-stakes deletions
    confirmInput: {
        mt: 2,
        mb: 3,
        '& .MuiInputBase-root': {
            borderRadius: 2,
            bgcolor: 'action.hover',
            '&.Mui-focused': {
                bgcolor: 'background.paper',
            },
        },
        '& .MuiInputBase-input': {
            fontSize: mobileTypography.body,
            textAlign: 'center',
            py: 1.5,
        },
    },
    confirmLabel: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
        textAlign: 'center',
        mb: 1,
    },
};

// Desktop styles for comparison
export const desktopDeleteConfirmStyles = {
    dialogPaper: {
        borderRadius: 4,
        m: 2,
        maxWidth: 440,
        boxShadow: '0 24px 80px rgba(0,0,0,0.2)',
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
    content: {
        p: 4,
        pt: 5,
        textAlign: 'center',
    },
    iconBox: {
        width: 96,
        height: 96,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mx: 'auto',
        mb: 3,
        background: 'linear-gradient(135deg, rgba(244, 63, 94, 0.15) 0%, rgba(244, 63, 94, 0.08) 100%)',
        animation: 'dangerPulse 2s ease-in-out infinite',
    },
    icon: {
        fontSize: 52,
        color: 'error.main',
    },
    title: {
        fontWeight: 700,
        fontSize: '1.375rem',
        mb: 1.5,
        letterSpacing: '-0.02em',
    },
    message: {
        fontSize: '0.9375rem',
        lineHeight: 1.6,
        mb: 4,
        maxWidth: 360,
        mx: 'auto',
        color: 'text.secondary',
    },
    buttonRow: {
        justifyContent: 'center',
        spacing: 2,
    },
    button: {
        minWidth: 140,
        py: 1.5,
        borderRadius: 3,
    },
};
