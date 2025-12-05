import { memo, useMemo } from 'react';
import { Card, Typography, Box, Stack, Chip, alpha, useTheme, useMediaQuery } from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';
import { Shield as ShieldIcon } from '@mui/icons-material';
import useThemeTokens from '../../../hooks/useThemeTokens';
import { calculatePercentage } from '../utils/helpers';

const VerificationPieChart = ({ userStats }) => {
    const themeTokens = useThemeTokens();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const shouldAnimate = !isMobile && !prefersReducedMotion;

    const statusPalette = useMemo(
        () => ({
            verified: {
                color: themeTokens.success,
                bg: alpha(themeTokens.success, 0.15),
                gradient: `linear-gradient(135deg, ${themeTokens.success} 0%, #10b981 100%)`,
            },
            disputed: {
                color: themeTokens.error,
                bg: alpha(themeTokens.error, 0.15),
                gradient: `linear-gradient(135deg, ${themeTokens.error} 0%, #ef4444 100%)`,
            },
            pending: {
                color: themeTokens.warning,
                bg: alpha(themeTokens.warning, 0.15),
                gradient: `linear-gradient(135deg, ${themeTokens.warning} 0%, #f59e0b 100%)`,
            },
            unverified: {
                color: themeTokens.info,
                bg: alpha(themeTokens.info, 0.15),
                gradient: `linear-gradient(135deg, ${themeTokens.info} 0%, #3b82f6 100%)`,
            },
        }),
        [themeTokens]
    );

    const pieData = useMemo(() => [
        {
            id: 0,
            value: userStats.verification_stats.verified_count,
            label: 'Verified',
            color: statusPalette.verified.color,
        },
        {
            id: 1,
            value: userStats.verification_stats.disputed_count,
            label: 'Disputed',
            color: statusPalette.disputed.color,
        },
        {
            id: 2,
            value: userStats.verification_stats.pending_count,
            label: 'Pending',
            color: statusPalette.pending.color,
        },
        {
            id: 3,
            value: userStats.verification_stats.unverified_count,
            label: 'Unverified',
            color: statusPalette.unverified.color,
        },
    ], [userStats.verification_stats, statusPalette]);

    const totalContent = userStats.content_stats.total_content;

    // Memoize chart dimensions
    const chartDimensions = useMemo(() => ({
        width: isSmall ? 250 : 280,
        height: isSmall ? 180 : 220,
    }), [isSmall]);

    return (
        <Card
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
                height: '100%',
                width: '100%',
                boxSizing: 'border-box',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(90deg, ${themeTokens.success}, ${themeTokens.warning}, ${themeTokens.error})`,
                },
            }}
        >
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: 2 }}>
                <Box
                    sx={{
                        background: `linear-gradient(135deg, ${alpha(themeTokens.success, 0.2)} 0%, ${alpha(themeTokens.info, 0.2)} 100%)`,
                        borderRadius: 2.5,
                        padding: 1.25,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${alpha(themeTokens.success, 0.3)}`,
                        transition: shouldAnimate ? 'transform 0.2s ease' : 'none',
                        '&:hover': shouldAnimate ? { transform: 'scale(1.05)' } : {},
                    }}
                >
                    <ShieldIcon sx={{ fontSize: 24, color: 'success.main' }} />
                </Box>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
                        Verification Status
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Fact-check distribution
                    </Typography>
                </Box>
            </Stack>

            <Box sx={{ marginBottom: 3 }}>
                <Typography variant="body2" color="text.secondary" sx={{ marginBottom: 1 }}>
                    Distribution of fact-check verification results
                </Typography>
                {userStats.verification_stats.verification_rate !== null && (
                    <Chip
                        label={`Verification Rate: ${userStats.verification_stats.verification_rate}%`}
                        size="small"
                        sx={{
                            bgcolor: 'success.main',
                            color: 'white',
                            fontWeight: 700,
                            fontSize: '0.75rem',
                            height: '24px',
                        }}
                    />
                )}
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: { xs: 2, sm: 3 } }}>
                <PieChart
                    series={[
                        {
                            data: pieData,
                            highlightScope: { faded: 'global', highlighted: 'item' },
                            faded: {
                                innerRadius: 30,
                                additionalRadius: -30,
                                color: (theme) => theme.palette.text.disabled,
                            },
                            // Add rounded corners to pie segments
                            cornerRadius: 4,
                            paddingAngle: 2,
                        },
                    ]}
                    width={chartDimensions.width}
                    height={chartDimensions.height}
                    slotProps={{ legend: { hidden: true } }}
                />
            </Box>

            {/* Legend */}
            <Stack spacing={1.5}>
                {pieData.map((item) => (
                    <Box
                        key={item.id}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: { xs: 1.25, sm: 1.5 },
                            borderRadius: 2.5,
                            bgcolor: statusPalette[item.label.toLowerCase()]?.bg || 'action.selected',
                            border: '1px solid',
                            borderColor: alpha(item.color, 0.3),
                            cursor: 'pointer',
                            transition: shouldAnimate ? 'transform 0.2s ease, box-shadow 0.2s ease' : 'none',
                            willChange: shouldAnimate ? 'transform' : 'auto',
                            '&:hover': shouldAnimate ? {
                                transform: 'translateX(4px)',
                                boxShadow: `0 4px 20px ${alpha(item.color, 0.3)}`,
                            } : {},
                        }}
                    >
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Box
                                sx={{
                                    width: 14,
                                    height: 14,
                                    borderRadius: '50%',
                                    background: statusPalette[item.label.toLowerCase()]?.gradient || item.color,
                                    boxShadow: `0 0 12px ${alpha(item.color, 0.5)}`,
                                }}
                            />
                            <Typography
                                sx={{
                                    color: 'text.primary',
                                    fontSize: '0.875rem',
                                    fontWeight: 600,
                                }}
                            >
                                {item.label}
                            </Typography>
                        </Stack>
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Typography
                                sx={{
                                    color: 'text.primary',
                                    fontWeight: 800,
                                    fontSize: '1.125rem',
                                }}
                            >
                                {item.value}
                            </Typography>
                            <Box
                                sx={{
                                    background: statusPalette[item.label.toLowerCase()]?.gradient || item.color,
                                    color: 'white',
                                    fontWeight: 700,
                                    fontSize: '0.6875rem',
                                    padding: '4px 10px',
                                    borderRadius: 2,
                                    boxShadow: `0 2px 8px ${alpha(item.color, 0.4)}`,
                                }}
                            >
                                {calculatePercentage(item.value, totalContent)}%
                            </Box>
                        </Stack>
                    </Box>
                ))}
            </Stack>
        </Card>
    );
};

export default memo(VerificationPieChart);
