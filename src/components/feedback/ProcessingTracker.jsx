import React, { useState, forwardRef, useMemo } from 'react';
import { Box, Typography, LinearProgress, alpha, IconButton, Collapse, Chip, useMediaQuery, useTheme, Slide } from '@mui/material';
import Snackbar from '@mui/material/Snackbar';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { useNotifications } from '../../context/NotificationContext';

const SlideDownTransition = forwardRef(function SlideDownTransition(props, ref) {
    return <Slide {...props} ref={ref} direction="down" />;
});

/**
 * Map backend processing status to color
 */
const getStatusColor = (processing_status) => {
    const statusColors = {
        'pending': 'info',
        'pending_moderation': 'info',
        'moderating': 'primary',
        'extracting_content': 'primary',
        'classifying_nature': 'primary',
        'verifying_facts': 'primary',
        'complete': 'success',
        'rejected': 'error',
        'error': 'error',
    };
    return statusColors[processing_status] || 'primary';
};

/**
 * ProcessingTracker - Thin, compact real-time progress indicator
 * Handles multiple uploads with collapse/expand functionality
 */
export function ProcessingTracker() {
    const { notifications } = useNotifications();
    const [expanded, setExpanded] = useState(true);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    // Hide on mobile - using bottom nav animations instead
    if (isMobile) return null;

    // Memoize processing notifications filter to prevent recalculation
    const processingNotifications = useMemo(
        () => notifications.filter(n => n.type === 'processing'),
        [notifications]
    );

    if (processingNotifications.length === 0) return null;

    // Memoize computed values
    const hasMultiple = useMemo(
        () => processingNotifications.length > 1,
        [processingNotifications.length]
    );

    const anchorOrigin = useMemo(
        () => isMobile
            ? { vertical: 'top', horizontal: 'center' }
            : { vertical: 'top', horizontal: 'right' },
        [isMobile]
    );

    const safeTopOffset = 'calc(var(--app-mobile-top-offset, 64px) + 12px)';
    const transitionProps = isMobile ? { timeout: { enter: 240, exit: 180 } } : undefined;

    return (
        <Snackbar
            open={processingNotifications.length > 0}
            anchorOrigin={anchorOrigin}
            TransitionComponent={SlideDownTransition}
            TransitionProps={transitionProps}
            sx={{
                top: isMobile ? safeTopOffset : { xs: '72px', sm: '80px' },
                right: isMobile ? 'auto' : { xs: '8px', sm: '16px' },
                left: isMobile ? '50%' : 'auto',
                transform: isMobile ? 'translateX(-50%)' : 'none',
                width: isMobile ? '100%' : 'auto',
                px: isMobile ? 0 : undefined,
            }}
        >
            <Box
                sx={(theme) => ({
                    minWidth: isMobile ? 'unset' : 280,
                    width: isMobile ? 'calc(100vw - 24px)' : 'auto',
                    maxWidth: isMobile ? 420 : 380,
                    bgcolor: isMobile
                        ? alpha(theme.palette.background.paper, theme.palette.mode === 'dark' ? 0.92 : 0.88)
                        : theme.palette.background.paper,
                    borderRadius: isMobile ? 3 : 1.5,
                    boxShadow: isMobile
                        ? '0 14px 32px rgba(0,0,0,0.22)'
                        : theme.shadows[6],
                    border: isMobile
                        ? `1px solid ${alpha(theme.palette.common.white, theme.palette.mode === 'dark' ? 0.08 : 0.22)}`
                        : `1px solid ${theme.palette.divider}`,
                    overflow: 'hidden',
                    backdropFilter: isMobile ? 'blur(18px)' : 'none',
                    padding: isMobile ? theme.spacing(1.5, 1.5, 1.25) : 0,
                })}
            >
                {/* Header - Always visible (expand/collapse only, no text) */}
                {hasMultiple && (
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            px: isMobile ? 1.25 : 1.5,
                            py: isMobile ? 0.5 : 0.75,
                            height: 32, // Fixed height to prevent modal resizing
                            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                            borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
                        }}
                    >
                        <IconButton
                            size="small"
                            onClick={() => setExpanded(!expanded)}
                            sx={{ p: 0.25 }}
                            aria-label={expanded ? 'Collapse' : 'Expand'}
                        >
                            {expanded ? (
                                <ExpandLessIcon fontSize="small" />
                            ) : (
                                <ExpandMoreIcon fontSize="small" />
                            )}
                        </IconButton>
                    </Box>
                )}

                {/* Progress Items */}
                <Collapse in={expanded} timeout="auto">
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        {processingNotifications.map((notif, index) => (
                            <TrackerCard
                                key={notif.id}
                                progress={notif.progress || 0}
                                processing_status={notif.processing_status}
                                contentType={notif.contentType}
                                isLast={index === processingNotifications.length - 1}
                                isCompact={isMobile || isTablet}
                            />
                        ))}
                    </Box>
                </Collapse>
            </Box>
        </Snackbar>
    );
}

/**
 * Thin, compact tracker card - Single line design
 * Optimized with React.memo to prevent unnecessary re-renders
 */
const TrackerCard = React.memo(({ progress, processing_status, contentType, isLast, isCompact }) => {
    const statusColor = React.useMemo(
        () => getStatusColor(processing_status),
        [processing_status]
    );

    return (
        <Box
            sx={{
                px: isCompact ? 1.25 : 1.5,
                py: isCompact ? 0.85 : 1,
                borderBottom: !isLast ? (theme) => `1px solid ${alpha(theme.palette.divider, 0.5)}` : 'none',
                transition: 'background-color 0.2s ease',
                borderRadius: isCompact ? 2.5 : 0,
                '&:hover': {
                    bgcolor: (theme) => alpha(theme.palette.action.hover, 0.03),
                },
            }}
        >
            {/* Single line: Badge + Progress */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 1,
                    mb: isCompact ? 0.5 : 0.75,
                }}
            >
                <Chip
                    label={contentType === 'post' ? 'Post' : 'Reel'}
                    size="small"
                    color={statusColor}
                    sx={{
                        height: isCompact ? 20 : 18,
                        fontSize: isCompact ? '0.7rem' : '0.65rem',
                        fontWeight: 600,
                        '& .MuiChip-label': {
                            px: isCompact ? 1 : 0.75,
                            py: 0,
                        },
                    }}
                />
                <Typography
                    variant="caption"
                    sx={{
                        fontWeight: 700,
                        color: `${statusColor}.main`,
                        fontSize: isCompact ? '0.8rem' : '0.75rem',
                        fontVariantNumeric: 'tabular-nums',
                        minWidth: 38,
                        textAlign: 'right',
                    }}
                >
                    {progress}%
                </Typography>
            </Box>

            {/* Thin Progress Bar */}
            <LinearProgress
                variant="determinate"
                value={progress}
                color={statusColor}
                sx={{
                    height: isCompact ? 5 : 4,
                    borderRadius: 2,
                    bgcolor: (theme) => alpha(theme.palette[statusColor].main, 0.12),
                    '& .MuiLinearProgress-bar': {
                        borderRadius: 2,
                        transition: 'transform 0.5s ease-out, background-color 0.3s ease',
                    },
                }}
            />

            {/* Status text - Shows intermediate steps */}
            {processing_status && (
                <Typography
                    variant="caption"
                    sx={{
                        display: 'block',
                        mt: isCompact ? 0.35 : 0.5,
                        color: 'text.secondary',
                        fontSize: isCompact ? '0.72rem' : '0.6875rem',
                        textTransform: 'capitalize',
                        opacity: 0.8,
                        whiteSpace: isCompact ? 'nowrap' : 'normal',
                        overflow: isCompact ? 'hidden' : 'visible',
                        textOverflow: isCompact ? 'ellipsis' : 'unset',
                    }}
                >
                    {processing_status.replace(/_/g, ' ')}
                </Typography>
            )}
        </Box>
    );
});

// Display name for debugging
TrackerCard.displayName = 'TrackerCard';

export default ProcessingTracker;
