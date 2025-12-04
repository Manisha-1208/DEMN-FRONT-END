import { forwardRef, memo, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import {
    Box,
    SwipeableDrawer,
    Typography,
    IconButton,
    styled,
    keyframes,
    alpha,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';

// ==================== ANIMATIONS ====================

const pulseGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
  }
  50% {
    box-shadow: 0 0 30px rgba(139, 92, 246, 0.4);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const breathe = keyframes`
  0%, 100% {
    transform: scale(1);
    opacity: 0.6;
  }
  50% {
    transform: scale(1.02);
    opacity: 0.8;
  }
`;

// ==================== STYLED COMPONENTS ====================

const StyledDrawer = styled(SwipeableDrawer, {
    shouldForwardProp: (prop) => prop !== 'maxHeight' && prop !== 'variant',
})(({ theme, maxHeight, variant }) => ({
    '& .MuiDrawer-paper': {
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        maxHeight: maxHeight || '92vh',
        // Premium glassmorphism background
        background: theme.palette.mode === 'dark'
            ? `linear-gradient(180deg, ${alpha(theme.palette.background.paper, 0.98)} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`
            : `linear-gradient(180deg, ${alpha('#FFFFFF', 0.98)} 0%, ${alpha('#FAFAFA', 0.96)} 100%)`,
        // Subtle backdrop blur for modern effect (GPU accelerated)
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        // Layered shadow for depth perception
        boxShadow: theme.palette.mode === 'dark'
            ? `0 -8px 32px ${alpha(theme.palette.common.black, 0.35)}, 
               0 -2px 8px ${alpha(theme.palette.common.black, 0.2)},
               inset 0 1px 0 ${alpha(theme.palette.common.white, 0.05)}`
            : `0 -8px 32px ${alpha(theme.palette.common.black, 0.08)}, 
               0 -2px 8px ${alpha(theme.palette.common.black, 0.04)},
               inset 0 1px 0 ${alpha(theme.palette.common.white, 0.8)}`,
        overflow: 'visible',
        // GPU acceleration for smooth animations
        transform: 'translateZ(0)',
        willChange: 'transform',
        backfaceVisibility: 'hidden',
        // Animated gradient border at top - follows rounded corners
        '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 28,
            background: variant === 'danger'
                ? `linear-gradient(90deg, ${theme.palette.error.main}, ${theme.palette.error.light}, ${theme.palette.error.main})`
                : `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, ${theme.palette.info.main}, ${theme.palette.primary.main})`,
            backgroundSize: '200% 100%',
            animation: `${shimmer} 3s linear infinite`,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            opacity: 0.9,
            // Create border effect using clip-path
            clipPath: 'polygon(0 0, 100% 0, 100% 3px, 0 3px)',
        },
        // Subtle inner glow
        '&::after': {
            content: '""',
            position: 'absolute',
            top: 3,
            left: 20,
            right: 20,
            height: 40,
            background: theme.palette.mode === 'dark'
                ? `radial-gradient(ellipse at center top, ${alpha(theme.palette.primary.main, 0.08)} 0%, transparent 70%)`
                : `radial-gradient(ellipse at center top, ${alpha(theme.palette.primary.main, 0.04)} 0%, transparent 70%)`,
            pointerEvents: 'none',
        },
    },
    '& .MuiBackdrop-root': {
        // Sophisticated backdrop with gradient
        background: theme.palette.mode === 'dark'
            ? `linear-gradient(180deg, ${alpha(theme.palette.common.black, 0.7)} 0%, ${alpha(theme.palette.common.black, 0.5)} 100%)`
            : `linear-gradient(180deg, ${alpha(theme.palette.common.black, 0.4)} 0%, ${alpha(theme.palette.common.black, 0.3)} 100%)`,
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
    },
}));

const DragHandle = styled(Box)(({ theme }) => ({
    width: 48,
    height: 5,
    backgroundColor: alpha(theme.palette.text.primary, 0.15),
    borderRadius: 100,
    margin: '14px auto 10px',
    flexShrink: 0,
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'grab',
    position: 'relative',
    // Subtle gradient shine
    background: theme.palette.mode === 'dark'
        ? `linear-gradient(90deg, ${alpha(theme.palette.text.primary, 0.1)}, ${alpha(theme.palette.text.primary, 0.2)}, ${alpha(theme.palette.text.primary, 0.1)})`
        : `linear-gradient(90deg, ${alpha(theme.palette.text.primary, 0.15)}, ${alpha(theme.palette.text.primary, 0.25)}, ${alpha(theme.palette.text.primary, 0.15)})`,
    '&::before': {
        content: '""',
        position: 'absolute',
        inset: -8,
        borderRadius: 20,
    },
    '&:hover': {
        backgroundColor: alpha(theme.palette.text.primary, 0.25),
        width: 56,
        transform: 'scaleY(1.2)',
    },
    '&:active': {
        cursor: 'grabbing',
        background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
        width: 64,
        transform: 'scaleY(1.1)',
        boxShadow: `0 0 12px ${alpha(theme.palette.primary.main, 0.4)}`,
    },
}));

const SheetHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(0.5, 2.5, 2, 2.5),
    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
    position: 'relative',
    flexShrink: 0,
    // Subtle gradient fade at bottom
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: 0,
        left: 16,
        right: 16,
        height: 1,
        background: `linear-gradient(90deg, transparent, ${alpha(theme.palette.primary.main, 0.2)}, transparent)`,
    },
}));

const SheetTitle = styled(Typography)(({ theme }) => ({
    fontWeight: 700,
    fontSize: '1.125rem',
    letterSpacing: '-0.025em',
    color: theme.palette.text.primary,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.25),
    animation: `${slideUp} 0.3s ease-out`,
    // Subtle text gradient for premium feel
    background: theme.palette.mode === 'dark'
        ? `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${alpha(theme.palette.text.primary, 0.85)} 100%)`
        : 'inherit',
    WebkitBackgroundClip: theme.palette.mode === 'dark' ? 'text' : 'inherit',
    WebkitTextFillColor: theme.palette.mode === 'dark' ? 'transparent' : 'inherit',
    backgroundClip: theme.palette.mode === 'dark' ? 'text' : 'inherit',
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
    position: 'absolute',
    right: 12,
    top: -2,
    width: 38,
    height: 38,
    color: theme.palette.text.secondary,
    backgroundColor: alpha(theme.palette.action.hover, 0.6),
    borderRadius: 12,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    border: `1px solid ${alpha(theme.palette.divider, 0.3)}`,
    '&:hover': {
        backgroundColor: alpha(theme.palette.error.main, 0.12),
        color: theme.palette.error.main,
        borderColor: alpha(theme.palette.error.main, 0.3),
        transform: 'rotate(90deg)',
    },
    '&:active': {
        transform: 'scale(0.9) rotate(90deg)',
    },
}));

const SheetContent = styled(Box)(({ theme }) => ({
    overflowY: 'auto',
    overflowX: 'hidden',
    flex: 1,
    minHeight: 0,
    WebkitOverflowScrolling: 'touch',
    touchAction: 'pan-y',
    overscrollBehavior: 'contain',
    // Smooth scroll behavior
    scrollBehavior: 'smooth',
    // Modern thin scrollbar
    '&::-webkit-scrollbar': {
        width: 4,
    },
    '&::-webkit-scrollbar-track': {
        background: 'transparent',
        margin: '4px 0',
    },
    '&::-webkit-scrollbar-thumb': {
        background: `linear-gradient(180deg, ${alpha(theme.palette.primary.main, 0.3)}, ${alpha(theme.palette.secondary.main, 0.3)})`,
        borderRadius: 100,
        '&:hover': {
            background: `linear-gradient(180deg, ${alpha(theme.palette.primary.main, 0.5)}, ${alpha(theme.palette.secondary.main, 0.5)})`,
        },
    },
    // Fade effect at edges
    maskImage: 'linear-gradient(to bottom, transparent 0%, black 8px, black calc(100% - 8px), transparent 100%)',
    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 8px, black calc(100% - 8px), transparent 100%)',
}));

// ==================== MOBILE BOTTOM SHEET COMPONENT ====================

const MobileBottomSheetBase = forwardRef(({
    open,
    onOpen,
    onClose,
    title,
    titleIcon,
    children,
    showCloseButton = true,
    showDragHandle = true,
    showHeader = true,
    fullHeight = false,
    disableSwipeToOpen = true,
    contentSx = {},
    paperSx = {},
    maxHeight = '90vh',
    snapHeight = '70vh',
    variant = 'default',
    ...props
}, ref) => {
    const iOS = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);

    // Memoize handlers for performance
    const handleClose = useCallback(() => {
        onClose?.();
    }, [onClose]);

    const handleOpen = useCallback(() => {
        onOpen?.();
    }, [onOpen]);

    // Memoize paper props
    const paperProps = useMemo(() => ({
        sx: {
            height: fullHeight ? maxHeight : snapHeight,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            ...paperSx,
        },
    }), [fullHeight, maxHeight, snapHeight, paperSx]);

    // Memoize modal props
    const modalProps = useMemo(() => ({
        keepMounted: true,
    }), []);

    return (
        <StyledDrawer
            ref={ref}
            anchor="bottom"
            open={open}
            onClose={handleClose}
            onOpen={handleOpen}
            disableSwipeToOpen={disableSwipeToOpen}
            disableDiscovery={iOS}
            maxHeight={maxHeight}
            variant={variant}
            ModalProps={modalProps}
            PaperProps={paperProps}
            {...props}
        >
            {/* Drag Handle */}
            {showDragHandle && <DragHandle />}

            {/* Header */}
            {showHeader && (title || showCloseButton) && (
                <SheetHeader>
                    {title && (
                        <SheetTitle>
                            {titleIcon}
                            {title}
                        </SheetTitle>
                    )}
                    {showCloseButton && (
                        <CloseButton onClick={handleClose} aria-label="Close">
                            <CloseIcon fontSize="small" />
                        </CloseButton>
                    )}
                </SheetHeader>
            )}

            {/* Content */}
            <SheetContent sx={contentSx}>
                {children}
            </SheetContent>
        </StyledDrawer>
    );
});

MobileBottomSheetBase.displayName = 'MobileBottomSheet';

// Memoize the component for performance
const MobileBottomSheet = memo(MobileBottomSheetBase);

MobileBottomSheet.propTypes = {
    open: PropTypes.bool.isRequired,
    onOpen: PropTypes.func,
    onClose: PropTypes.func.isRequired,
    title: PropTypes.node,
    titleIcon: PropTypes.node,
    children: PropTypes.node,
    showCloseButton: PropTypes.bool,
    showDragHandle: PropTypes.bool,
    showHeader: PropTypes.bool,
    fullHeight: PropTypes.bool,
    disableSwipeToOpen: PropTypes.bool,
    contentSx: PropTypes.object,
    paperSx: PropTypes.object,
    maxHeight: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    snapHeight: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    variant: PropTypes.oneOf(['default', 'danger']),
};

// ==================== PRESET VARIANTS ====================

// Options List Item Component for bottom sheets
export const BottomSheetOption = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'danger' && prop !== 'selected' && prop !== 'disabled',
})(({ theme, danger, selected, disabled }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    padding: theme.spacing(2, 2.5),
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    color: disabled
        ? theme.palette.text.disabled
        : danger
            ? theme.palette.error.main
            : theme.palette.text.primary,
    backgroundColor: selected ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
    borderLeft: selected ? `3px solid ${theme.palette.primary.main}` : '3px solid transparent',
    borderRadius: selected ? '0 12px 12px 0' : 0,
    position: 'relative',
    overflow: 'hidden',
    opacity: disabled ? 0.5 : 1,
    // Animated slide-in
    animation: `${slideUp} 0.25s ease-out`,
    animationFillMode: 'both',
    // Gradient highlight on selection
    ...(selected && {
        background: `linear-gradient(90deg, ${alpha(theme.palette.primary.main, 0.12)} 0%, ${alpha(theme.palette.primary.main, 0.04)} 100%)`,
    }),
    // Ripple effect placeholder
    '&::after': {
        content: '""',
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(circle at var(--ripple-x, 50%) var(--ripple-y, 50%), ${alpha(danger ? theme.palette.error.main : theme.palette.primary.main, 0.15)} 0%, transparent 60%)`,
        opacity: 0,
        transition: 'opacity 0.3s ease',
        pointerEvents: 'none',
    },
    '&:hover': {
        backgroundColor: disabled
            ? 'transparent'
            : danger
                ? alpha(theme.palette.error.main, 0.08)
                : alpha(theme.palette.primary.main, 0.06),
        '&::after': {
            opacity: disabled ? 0 : 1,
        },
    },
    '&:active': {
        backgroundColor: disabled
            ? 'transparent'
            : danger
                ? alpha(theme.palette.error.main, 0.15)
                : alpha(theme.palette.primary.main, 0.12),
        transform: disabled ? 'none' : 'scale(0.99)',
    },
    // Icon styling with enhanced animations
    '& .MuiSvgIcon-root': {
        fontSize: 24,
        color: disabled
            ? theme.palette.text.disabled
            : danger
                ? theme.palette.error.main
                : theme.palette.text.secondary,
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        flexShrink: 0,
    },
    '&:hover .MuiSvgIcon-root': {
        transform: disabled ? 'none' : 'scale(1.15)',
        color: disabled
            ? theme.palette.text.disabled
            : danger
                ? theme.palette.error.main
                : theme.palette.primary.main,
    },
    // Touch feedback highlight
    '@media (hover: none)': {
        '&:active': {
            backgroundColor: danger
                ? alpha(theme.palette.error.main, 0.2)
                : alpha(theme.palette.primary.main, 0.15),
        },
    },
}));

export const BottomSheetOptionText = styled(Typography)(() => ({
    fontSize: '0.9375rem',
    fontWeight: 500,
    flex: 1,
    letterSpacing: '-0.01em',
}));

export const BottomSheetOptionSubtext = styled(Typography)(({ theme }) => ({
    fontSize: '0.8125rem',
    color: theme.palette.text.secondary,
    marginTop: 3,
    lineHeight: 1.4,
    opacity: 0.9,
}));

export const BottomSheetDivider = styled(Box)(({ theme }) => ({
    height: 1,
    background: `linear-gradient(90deg, transparent, ${alpha(theme.palette.divider, 0.6)}, transparent)`,
    margin: theme.spacing(1.5, 2),
}));

// Action Button for bottom sheets (for confirmations, etc.)
export const BottomSheetButton = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'variant' && prop !== 'fullWidth' && prop !== 'loading',
})(({ theme, variant = 'default', fullWidth, loading }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1.75, 3),
    borderRadius: 14,
    cursor: loading ? 'wait' : 'pointer',
    fontWeight: 600,
    fontSize: '0.9375rem',
    letterSpacing: '-0.01em',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    width: fullWidth ? '100%' : 'auto',
    minWidth: 120,
    userSelect: 'none',
    position: 'relative',
    overflow: 'hidden',
    // GPU acceleration
    transform: 'translateZ(0)',
    willChange: 'transform',
    opacity: loading ? 0.7 : 1,
    pointerEvents: loading ? 'none' : 'auto',
    ...(variant === 'primary' && {
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
        color: theme.palette.common.white,
        boxShadow: `0 4px 16px ${alpha(theme.palette.primary.main, 0.4)}, 0 2px 8px ${alpha(theme.palette.secondary.main, 0.3)}`,
        border: 'none',
        // Animated shimmer effect
        '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '100%',
            height: '100%',
            background: `linear-gradient(90deg, transparent, ${alpha(theme.palette.common.white, 0.2)}, transparent)`,
            transition: 'left 0.5s ease',
        },
        '&:hover': {
            transform: 'translateY(-2px) scale(1.01)',
            boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.5)}, 0 4px 12px ${alpha(theme.palette.secondary.main, 0.4)}`,
            '&::before': {
                left: '100%',
            },
        },
        '&:active': {
            transform: 'translateY(0) scale(0.98)',
            boxShadow: `0 2px 8px ${alpha(theme.palette.primary.main, 0.4)}`,
        },
    }),
    ...(variant === 'danger' && {
        background: `linear-gradient(135deg, ${theme.palette.error.main} 0%, ${theme.palette.error.dark} 100%)`,
        color: theme.palette.common.white,
        boxShadow: `0 4px 16px ${alpha(theme.palette.error.main, 0.4)}`,
        '&:hover': {
            transform: 'translateY(-2px) scale(1.01)',
            boxShadow: `0 8px 24px ${alpha(theme.palette.error.main, 0.5)}`,
        },
        '&:active': {
            transform: 'translateY(0) scale(0.98)',
        },
    }),
    ...(variant === 'outline' && {
        background: 'transparent',
        color: theme.palette.text.primary,
        border: `2px solid ${alpha(theme.palette.divider, 0.6)}`,
        '&:hover': {
            borderColor: theme.palette.primary.main,
            color: theme.palette.primary.main,
            background: alpha(theme.palette.primary.main, 0.06),
            boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.1)}`,
        },
        '&:active': {
            transform: 'scale(0.98)',
        },
    }),
    ...(variant === 'ghost' && {
        background: alpha(theme.palette.action.hover, 0.4),
        color: theme.palette.text.secondary,
        border: 'none',
        '&:hover': {
            background: alpha(theme.palette.action.hover, 0.8),
            color: theme.palette.text.primary,
        },
        '&:active': {
            transform: 'scale(0.98)',
            background: alpha(theme.palette.action.hover, 1),
        },
    }),
}));

// Confirmation Icon Container
export const BottomSheetIconBox = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'color',
})(({ theme, color = 'primary' }) => {
    const colorMap = {
        primary: theme.palette.primary.main,
        error: theme.palette.error.main,
        warning: theme.palette.warning.main,
        success: theme.palette.success.main,
        info: theme.palette.info.main,
    };
    const selectedColor = colorMap[color] || colorMap.primary;

    return {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 88,
        height: 88,
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${alpha(selectedColor, 0.18)} 0%, ${alpha(selectedColor, 0.06)} 100%)`,
        color: selectedColor,
        marginBottom: theme.spacing(2.5),
        position: 'relative',
        animation: `${breathe} 2.5s ease-in-out infinite`,
        // Outer glow ring
        boxShadow: `0 0 0 8px ${alpha(selectedColor, 0.08)}, 0 8px 32px ${alpha(selectedColor, 0.2)}`,
        // Inner gradient glow
        '&::before': {
            content: '""',
            position: 'absolute',
            inset: -4,
            borderRadius: '50%',
            border: `2px dashed ${alpha(selectedColor, 0.25)}`,
            animation: `${pulseGlow} 2s ease-in-out infinite`,
        },
        // Subtle center highlight
        '&::after': {
            content: '""',
            position: 'absolute',
            top: '15%',
            left: '20%',
            right: '20%',
            height: '30%',
            borderRadius: '50%',
            background: `radial-gradient(ellipse at center, ${alpha(theme.palette.common.white, 0.15)} 0%, transparent 70%)`,
        },
        '& .MuiSvgIcon-root': {
            fontSize: 44,
            filter: `drop-shadow(0 2px 4px ${alpha(selectedColor, 0.3)})`,
        },
    };
});

export default MobileBottomSheet;
