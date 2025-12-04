/**
 * Mobile Typography System
 * Consistent font sizes across all mobile components
 * Optimized for readability and touch targets
 * 
 * Base: 16px (1rem)
 * Scale: 1.125 (Major Second) - Refined for mobile
 */

export const mobileTypography = {
    // Headlines - Larger for impact on mobile
    h1: '1.375rem',      // 22px - Modal titles, hero text
    h2: '1.1875rem',     // 19px - Section titles
    h3: '1.0625rem',     // 17px - Sheet titles, card headers

    // Body Text - Optimized for mobile readability
    body: '0.9375rem',   // 15px - Primary content, option text
    bodySmall: '0.875rem', // 14px - Secondary content, descriptions

    // Supporting Text
    caption: '0.8125rem',  // 13px - Subtitles, metadata
    captionSmall: '0.75rem', // 12px - Timestamps, hints

    // Micro Text
    label: '0.6875rem',    // 11px - Labels, badges, uppercase text
    micro: '0.625rem',     // 10px - Very small text, status indicators

    // Input Text
    input: '1rem',         // 16px - Prevents iOS zoom on focus

    // Icon Sizes - Scaled for better touch targets
    iconXLarge: 32,
    iconLarge: 26,
    iconMedium: 24,
    iconSmall: 20,
    iconXSmall: 16,

    // Avatar Sizes - Larger for mobile
    avatarXLarge: 56,
    avatarLarge: 44,
    avatarMedium: 36,
    avatarSmall: 30,
    avatarXSmall: 24,

    // Line Heights - Optimized for mobile screens
    lineHeightTight: 1.25,
    lineHeightNormal: 1.45,
    lineHeightRelaxed: 1.6,
    lineHeightLoose: 1.75,

    // Font Weights
    weightLight: 300,
    weightRegular: 400,
    weightMedium: 500,
    weightSemibold: 600,
    weightBold: 700,
    weightExtrabold: 800,

    // Letter Spacing
    trackingTight: '-0.025em',
    trackingNormal: '0',
    trackingWide: '0.025em',
    trackingWider: '0.05em',
    trackingWidest: '0.1em',

    // Touch Target Minimums (48px recommended)
    touchTargetMin: 44,
    touchTargetRecommended: 48,
    touchTargetLarge: 56,
};

// Shorthand for common text styles with enhanced visuals
export const mobileTextStyles = {
    // Sheet/Modal Titles
    sheetTitle: {
        fontSize: mobileTypography.h3,
        fontWeight: mobileTypography.weightSemibold,
        letterSpacing: mobileTypography.trackingTight,
        lineHeight: mobileTypography.lineHeightTight,
    },
    modalTitle: {
        fontSize: mobileTypography.h1,
        fontWeight: mobileTypography.weightBold,
        letterSpacing: mobileTypography.trackingTight,
        lineHeight: mobileTypography.lineHeightTight,
    },
    sectionTitle: {
        fontSize: mobileTypography.h2,
        fontWeight: mobileTypography.weightSemibold,
        letterSpacing: mobileTypography.trackingTight,
    },

    // Option/List Item Text
    optionText: {
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightMedium,
        letterSpacing: mobileTypography.trackingNormal,
    },
    optionSubtext: {
        fontSize: mobileTypography.caption,
        lineHeight: mobileTypography.lineHeightNormal,
        color: 'text.secondary',
        letterSpacing: mobileTypography.trackingNormal,
    },

    // Body/Content Text
    bodyText: {
        fontSize: mobileTypography.bodySmall,
        lineHeight: mobileTypography.lineHeightRelaxed,
        letterSpacing: mobileTypography.trackingNormal,
    },
    bodyLarge: {
        fontSize: mobileTypography.body,
        lineHeight: mobileTypography.lineHeightRelaxed,
    },

    // Caption/Meta Text
    caption: {
        fontSize: mobileTypography.captionSmall,
        color: 'text.secondary',
        lineHeight: mobileTypography.lineHeightNormal,
    },
    meta: {
        fontSize: mobileTypography.caption,
        color: 'text.secondary',
        lineHeight: mobileTypography.lineHeightTight,
    },

    // Label/Badge Text
    label: {
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightSemibold,
        textTransform: 'uppercase',
        letterSpacing: mobileTypography.trackingWider,
    },
    badge: {
        fontSize: mobileTypography.micro,
        fontWeight: mobileTypography.weightBold,
        letterSpacing: mobileTypography.trackingWide,
    },

    // Button Text
    buttonPrimary: {
        fontSize: mobileTypography.body,
        fontWeight: mobileTypography.weightSemibold,
        letterSpacing: mobileTypography.trackingNormal,
    },
    buttonSecondary: {
        fontSize: mobileTypography.bodySmall,
        fontWeight: mobileTypography.weightMedium,
    },
    buttonSmall: {
        fontSize: mobileTypography.caption,
        fontWeight: mobileTypography.weightMedium,
    },

    // Link Text
    link: {
        fontSize: mobileTypography.bodySmall,
        fontWeight: mobileTypography.weightMedium,
        textDecoration: 'none',
    },

    // Input Text
    inputText: {
        fontSize: mobileTypography.input,
        lineHeight: mobileTypography.lineHeightNormal,
    },
    inputLabel: {
        fontSize: mobileTypography.caption,
        fontWeight: mobileTypography.weightMedium,
    },
    inputHelper: {
        fontSize: mobileTypography.captionSmall,
        lineHeight: mobileTypography.lineHeightNormal,
    },

    // Status/Indicator Text
    status: {
        fontSize: mobileTypography.label,
        fontWeight: mobileTypography.weightSemibold,
        textTransform: 'uppercase',
        letterSpacing: mobileTypography.trackingWidest,
    },
};

// Responsive scaling utilities
export const mobileScaling = {
    // Use these for responsive text that scales with viewport
    fluidH1: 'clamp(1.25rem, 4vw, 1.5rem)',
    fluidH2: 'clamp(1.125rem, 3.5vw, 1.375rem)',
    fluidH3: 'clamp(1rem, 3vw, 1.25rem)',
    fluidBody: 'clamp(0.875rem, 2.5vw, 1rem)',
    fluidCaption: 'clamp(0.75rem, 2vw, 0.875rem)',
};
