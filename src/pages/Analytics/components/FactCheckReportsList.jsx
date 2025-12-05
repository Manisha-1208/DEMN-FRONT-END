import { Card, Typography, Box, Stack, IconButton, Tooltip, alpha, useTheme, useMediaQuery } from '@mui/material';
import { Assignment as ReportIcon, Image as ImageIcon, VideoLibrary as VideoIcon, Description as DescriptionIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import useThemeTokens from '../../../hooks/useThemeTokens';
import { useMemo } from 'react';
import { motion } from 'framer-motion';

const FactCheckReportsList = ({ reports, loading }) => {
    const navigate = useNavigate();
    const themeTokens = useThemeTokens();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const shouldAnimate = !isMobile && !prefersReducedMotion;

    const verificationColorMap = useMemo(
        () => ({
            verified: { color: themeTokens.success, gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
            disputed: { color: themeTokens.error, gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' },
            pending: { color: themeTokens.warning, gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' },
            not_applicable: { color: themeTokens.personal, gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' },
            personal: { color: themeTokens.personal, gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' },
            default: { color: themeTokens.primary, gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' },
        }),
        [themeTokens]
    );

    const getVerificationLabel = (status) => {
        const labels = {
            verified: 'Verified',
            disputed: 'Disputed',
            not_applicable: 'Personal',
            pending: 'Pending',
        };
        return labels[status] || 'Unverified';
    };

    // Animation variants - simplified and conditional
    const listItemVariants = shouldAnimate ? {
        hidden: { opacity: 0, x: -20 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.03, duration: 0.2 },
        }),
    } : {
        hidden: { opacity: 1, x: 0 },
        visible: { opacity: 1, x: 0 },
    };

    return (
        <Card
            component={shouldAnimate ? motion.div : 'div'}
            {...(shouldAnimate && {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.3 },
            })}
            sx={{
                bgcolor: isDark ? alpha(theme.palette.background.paper, 0.8) : 'background.paper',
                backdropFilter: { xs: 'none', md: 'blur(10px)' },
                border: '1px solid',
                borderColor: isDark ? alpha(theme.palette.divider, 0.2) : 'divider',
                padding: { xs: 2, sm: 3 },
                borderRadius: 4,
                boxShadow: isDark
                    ? '0 8px 32px rgba(0, 0, 0, 0.3)'
                    : '0 8px 32px rgba(0, 0, 0, 0.08)',
                height: { xs: 450, md: 500 },
                width: '100%',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(90deg, ${themeTokens.info}, ${themeTokens.primary}, ${themeTokens.secondary})`,
                },
            }}
        >
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: 1.5, flexShrink: 0 }}>
                <Box
                    component={shouldAnimate ? motion.div : 'div'}
                    {...(shouldAnimate && {
                        whileHover: { rotate: 360, scale: 1.05 },
                        transition: { duration: 0.3 },
                    })}
                    sx={{
                        background: `linear-gradient(135deg, ${alpha(themeTokens.info, 0.2)} 0%, ${alpha(themeTokens.primary, 0.2)} 100%)`,
                        borderRadius: 2.5,
                        padding: 1.25,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        border: `1px solid ${alpha(themeTokens.info, 0.3)}`,
                    }}
                >
                    <ReportIcon sx={{ fontSize: 24, color: 'info.main' }} />
                </Box>
                <Box>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            color: 'text.primary',
                            fontSize: { xs: '1rem', sm: '1.125rem' },
                            lineHeight: 1.2,
                        }}
                    >
                        Fact-Check Reports
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Recent verification results
                    </Typography>
                </Box>
            </Stack>

            {!loading && reports.length > 0 ? (
                <Box
                    sx={{
                        flex: 1,
                        overflowY: 'auto',
                        overflowX: 'hidden',
                        paddingRight: 0.5,
                        '&::-webkit-scrollbar': {
                            width: '6px',
                        },
                        '&::-webkit-scrollbar-track': {
                            backgroundColor: 'transparent',
                        },
                        '&::-webkit-scrollbar-thumb': {
                            backgroundColor: alpha(theme.palette.divider, 0.5),
                            borderRadius: '3px',
                            '&:hover': {
                                backgroundColor: alpha(theme.palette.text.disabled, 0.5),
                            },
                        },
                    }}
                >
                    <Stack spacing={{ xs: 1.5, sm: 2 }}>
                        {reports.map((report, index) => (
                            <Box
                                key={`${report.type}-${report.id}-${index}`}
                                component={shouldAnimate ? motion.div : 'div'}
                                {...(shouldAnimate && {
                                    custom: index,
                                    variants: listItemVariants,
                                    initial: "hidden",
                                    animate: "visible",
                                    whileHover: {
                                        x: 2,
                                        scale: 1.005,
                                    },
                                })}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: { xs: 1.5, sm: 2 },
                                    padding: { xs: 1.5, sm: 2 },
                                    bgcolor: isDark ? alpha(theme.palette.background.default, 0.5) : 'background.default',
                                    borderRadius: 3,
                                    border: '1px solid',
                                    borderColor: isDark ? alpha(theme.palette.divider, 0.2) : 'divider',
                                    transition: shouldAnimate ? 'transform 0.2s ease, box-shadow 0.2s ease' : 'none',
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    cursor: 'pointer',
                                    '&:hover': shouldAnimate ? {
                                        boxShadow: isDark
                                            ? '0 8px 25px rgba(0, 0, 0, 0.4)'
                                            : '0 8px 25px rgba(0, 0, 0, 0.12)',
                                    } : {},
                                }}
                                onClick={() => report.processing_status === 'complete' && navigate(`/fact-check/${report.type}/${report.id}`)}
                            >
                                {/* Icon */}
                                <Box
                                    sx={{
                                        background: report.type === 'post'
                                            ? `linear-gradient(135deg, ${alpha(themeTokens.primary, 0.15)} 0%, ${alpha(themeTokens.primary, 0.05)} 100%)`
                                            : `linear-gradient(135deg, ${alpha(themeTokens.secondary, 0.15)} 0%, ${alpha(themeTokens.secondary, 0.05)} 100%)`,
                                        borderRadius: 2.5,
                                        padding: { xs: 1, sm: 1.25 },
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        border: `1px solid ${alpha(report.type === 'post' ? themeTokens.primary : themeTokens.secondary, 0.2)}`,
                                    }}
                                >
                                    {report.type === 'post' ? (
                                        <ImageIcon sx={{ fontSize: { xs: 20, sm: 22 }, color: 'primary.main' }} />
                                    ) : (
                                        <VideoIcon sx={{ fontSize: { xs: 20, sm: 22 }, color: 'secondary.main' }} />
                                    )}
                                </Box>

                                {/* Content */}
                                <Box sx={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ marginBottom: 0.5, flexWrap: 'wrap', gap: 0.5 }}>
                                        <Typography
                                            sx={{
                                                fontSize: { xs: '0.8125rem', sm: '0.875rem' },
                                                fontWeight: 700,
                                                color: 'text.primary',
                                                whiteSpace: 'nowrap',
                                            }}
                                        >
                                            {report.type === 'post' ? 'Post' : 'Reel'}
                                        </Typography>
                                        {report.processing_status === 'complete' && (
                                            <Box
                                                sx={{
                                                    fontSize: '0.6875rem',
                                                    fontWeight: 700,
                                                    padding: '3px 10px',
                                                    borderRadius: 2,
                                                    background: verificationColorMap[report.verification_status]?.gradient || verificationColorMap.default.gradient,
                                                    color: 'white',
                                                    boxShadow: `0 2px 8px ${alpha(verificationColorMap[report.verification_status]?.color || themeTokens.primary, 0.4)}`,
                                                }}
                                            >
                                                {getVerificationLabel(report.verification_status)}
                                            </Box>
                                        )}
                                        {report.processing_status === 'pending' && (
                                            <Box
                                                sx={{
                                                    fontSize: '0.6875rem',
                                                    fontWeight: 700,
                                                    padding: '3px 10px',
                                                    borderRadius: 2,
                                                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                                    color: 'white',
                                                    animation: shouldAnimate ? 'pulse 2s infinite' : 'none',
                                                    '@keyframes pulse': {
                                                        '0%, 100%': { opacity: 1 },
                                                        '50%': { opacity: 0.7 },
                                                    },
                                                }}
                                            >
                                                Processing...
                                            </Box>
                                        )}
                                    </Stack>
                                    <Typography
                                        sx={{
                                            fontSize: { xs: '0.75rem', sm: '0.8125rem' },
                                            color: 'text.secondary',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                            marginBottom: 0.5,
                                            width: '100%',
                                        }}
                                    >
                                        {report.caption ? report.caption.substring(0, 50) + '...' : 'No caption'}
                                    </Typography>
                                    <Typography
                                        sx={{
                                            fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                                            color: 'text.disabled',
                                            fontWeight: 500,
                                        }}
                                    >
                                        {(() => {
                                          // ─── TIMEZONE CONVERSION ─── Parse UTC timestamp and convert to user's local timezone
                                          if (!report.created_at) return 'N/A';
                                          const normalizedTimestamp = report.created_at.endsWith('Z') 
                                            ? report.created_at 
                                            : report.created_at.includes('T') 
                                              ? `${report.created_at}Z` 
                                              : report.created_at;
                                          const date = new Date(normalizedTimestamp);
                                          if (isNaN(date.getTime())) return 'N/A';
                                          return date.toLocaleDateString(undefined, {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                          });
                                        })()}
                                    </Typography>
                                </Box>

                                {/* Action Button */}
                                <Tooltip title={report.processing_status === 'complete' ? 'View Report' : 'Report not ready'} arrow>
                                    <span>
                                        <IconButton
                                            component={motion.button}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigate(`/fact-check/${report.type}/${report.id}`);
                                            }}
                                            disabled={report.processing_status !== 'complete'}
                                            sx={{
                                                flexShrink: 0,
                                                background: report.processing_status === 'complete'
                                                    ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                                                    : alpha(theme.palette.action.disabled, 0.2),
                                                color: report.processing_status === 'complete' ? 'white' : 'text.disabled',
                                                width: { xs: 36, sm: 40 },
                                                height: { xs: 36, sm: 40 },
                                                boxShadow: report.processing_status === 'complete'
                                                    ? '0 4px 15px rgba(99, 102, 241, 0.3)'
                                                    : 'none',
                                                '&:hover': {
                                                    background: report.processing_status === 'complete'
                                                        ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)'
                                                        : alpha(theme.palette.action.disabled, 0.3),
                                                    boxShadow: report.processing_status === 'complete'
                                                        ? '0 6px 20px rgba(99, 102, 241, 0.4)'
                                                        : 'none',
                                                },
                                                '&:disabled': {
                                                    background: alpha(theme.palette.action.disabled, 0.2),
                                                    color: 'text.disabled',
                                                },
                                            }}
                                        >
                                            <DescriptionIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
                                        </IconButton>
                                    </span>
                                </Tooltip>
                            </Box>
                        ))}
                    </Stack>
                </Box>
            ) : (
                <Box
                    component={shouldAnimate ? motion.div : 'div'}
                    {...(shouldAnimate && {
                        initial: { opacity: 0, scale: 0.9 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 0.3 },
                    })}
                    sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: { xs: 2, sm: 3 },
                        color: 'text.secondary',
                        textAlign: 'center',
                    }}
                >
                    <Box
                        component={shouldAnimate ? motion.div : 'div'}
                        {...(shouldAnimate && {
                            animate: { y: [0, -4, 0] },
                            transition: { duration: 3, repeat: Infinity },
                        })}
                        sx={{ fontSize: { xs: '48px', sm: '56px' }, marginBottom: 2 }}
                    >
                        📋
                    </Box>
                    <Typography
                        sx={{
                            fontSize: { xs: '1rem', sm: '1.125rem' },
                            marginBottom: 1,
                            fontWeight: 700,
                            color: 'text.primary',
                        }}
                    >
                        No Reports Yet
                    </Typography>
                    <Typography sx={{ fontSize: { xs: '0.8125rem', sm: '0.875rem' }, color: 'text.secondary' }}>
                        Reports will appear here after uploading content
                    </Typography>
                </Box>
            )}
        </Card>
    );
};

export default FactCheckReportsList;
