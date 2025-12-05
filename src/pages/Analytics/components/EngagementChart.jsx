import { memo, useMemo, useEffect, useRef, useState } from 'react';
import { Card, Typography, Box, Stack, alpha, useTheme, useMediaQuery } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';
import { TrendingUp as ChartIcon, ArrowUpward } from '@mui/icons-material';
import useThemeTokens from '../../../hooks/useThemeTokens';

const EngagementChart = ({ userStats }) => {
    const themeTokens = useThemeTokens();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const shouldAnimate = !isMobile && !prefersReducedMotion;

    // Use media queries for responsive dimensions (memoized)
    const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
    const isLarge = useMediaQuery(theme.breakpoints.up('lg'));

    const chartContainerRef = useRef(null);
    const [chartWidth, setChartWidth] = useState(0);

    // Memoize chart data
    const chartData = useMemo(() => [
        {
            label: 'Avg Likes',
            value: userStats.engagement_stats.avg_likes_per_post,
            color: themeTokens.primary,
        },
        {
            label: 'Avg Comments',
            value: userStats.engagement_stats.avg_comments_per_post,
            color: themeTokens.secondary,
        },
        {
            label: 'Total Likes (÷100)',
            value: userStats.engagement_stats.total_likes / 100,
            color: themeTokens.success,
        },
        {
            label: 'Total Comments (÷10)',
            value: userStats.engagement_stats.total_comments / 10,
            color: themeTokens.warning,
        },
    ], [userStats.engagement_stats, themeTokens]);

    // Memoize computed values
    const { highestValue, avgValue } = useMemo(() => ({
        highestValue: Math.max(...chartData.map((d) => d.value)),
        avgValue: chartData.reduce((sum, d) => sum + d.value, 0) / chartData.length,
    }), [chartData]);

    // Memoize chart dimensions based on breakpoints
    const chartHeight = useMemo(() => (isSmall ? 250 : 300), [isSmall]);

    useEffect(() => {
        const element = chartContainerRef.current;
        if (!element) return;

        const observer = new ResizeObserver((entries) => {
            if (!entries[0]) return;
            setChartWidth(entries[0].contentRect.width);
        });

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const computedChartWidth = chartWidth || (isLarge ? 600 : isSmall ? 320 : 500);

    return (
        <Card
            sx={{
                bgcolor: isDark ? alpha(theme.palette.background.paper, 0.8) : 'background.paper',
                backdropFilter: { xs: 'none', md: 'blur(10px)' },
                border: '1px solid',
                borderColor: isDark ? alpha(theme.palette.divider, 0.2) : 'divider',
                padding: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 4,
                boxShadow: isDark
                    ? '0 8px 32px rgba(0, 0, 0, 0.3)'
                    : '0 8px 32px rgba(0, 0, 0, 0.08)',
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(90deg, ${themeTokens.primary}, ${themeTokens.secondary}, ${themeTokens.success})`,
                },
            }}
        >
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: 2 }}>
                <Box
                    sx={{
                        background: `linear-gradient(135deg, ${alpha(themeTokens.primary, 0.2)} 0%, ${alpha(themeTokens.secondary, 0.2)} 100%)`,
                        borderRadius: 2.5,
                        padding: 1.25,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${alpha(themeTokens.primary, 0.3)}`,
                        transition: shouldAnimate ? 'transform 0.2s ease' : 'none',
                        '&:hover': shouldAnimate ? { transform: 'scale(1.05)' } : {},
                    }}
                >
                    <ChartIcon sx={{ fontSize: 24, color: 'primary.main' }} />
                </Box>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
                        Engagement Breakdown
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Content interaction metrics
                    </Typography>
                </Box>
            </Stack>

            <Box
                ref={chartContainerRef}
                sx={{
                    width: '100%',
                    minHeight: { xs: 250, sm: 300 },
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    overflow: 'visible',
                }}
            >
                <BarChart
                    xAxis={[
                        {
                            scaleType: 'band',
                            data: chartData.map((d) => d.label),
                        },
                    ]}
                    series={[
                        {
                            data: chartData.map((d) => d.value),
                            color: themeTokens.primary,
                        },
                    ]}
                    width={computedChartWidth}
                    height={chartHeight}
                    slotProps={{ legend: { hidden: true } }}
                    sx={{
                        '& .MuiChartsAxis-tickLabel': {
                            fill: (theme) => theme.palette.text.secondary,
                            fontSize: { xs: '10px', sm: '12px' },
                            fontWeight: 500,
                        },
                        '& .MuiChartsAxis-line': {
                            stroke: (theme) => theme.palette.divider,
                            strokeWidth: 2,
                        },
                        '& .MuiChartsAxis-tick': {
                            stroke: (theme) => theme.palette.divider,
                        },
                    }}
                />
            </Box>

            {/* Stats Summary */}
            <Box
                sx={{
                    marginTop: { xs: 2, sm: 3 },
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 2,
                }}
            >
                <Box
                    sx={{
                        padding: { xs: 1.5, sm: 2 },
                        background: `linear-gradient(135deg, ${alpha(themeTokens.primary, 0.1)} 0%, ${alpha(themeTokens.primary, 0.05)} 100%)`,
                        borderRadius: 3,
                        border: `1px solid ${alpha(themeTokens.primary, 0.2)}`,
                        transition: shouldAnimate ? 'transform 0.2s ease' : 'none',
                        '&:hover': shouldAnimate ? { transform: 'translateY(-2px)' } : {},
                    }}
                >
                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ marginBottom: 0.5 }}>
                        <ArrowUpward sx={{ fontSize: 14, color: 'success.main' }} />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Highest
                        </Typography>
                    </Stack>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 800,
                            background: `linear-gradient(135deg, ${themeTokens.primary} 0%, ${themeTokens.secondary} 100%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        {highestValue.toFixed(1)}
                    </Typography>
                </Box>
                <Box
                    sx={{
                        padding: { xs: 1.5, sm: 2 },
                        background: `linear-gradient(135deg, ${alpha(themeTokens.secondary, 0.1)} 0%, ${alpha(themeTokens.secondary, 0.05)} 100%)`,
                        borderRadius: 3,
                        border: `1px solid ${alpha(themeTokens.secondary, 0.2)}`,
                        transition: shouldAnimate ? 'transform 0.2s ease' : 'none',
                        '&:hover': shouldAnimate ? { transform: 'translateY(-2px)' } : {},
                    }}
                >
                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ marginBottom: 0.5 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Average
                        </Typography>
                    </Stack>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 800,
                            background: `linear-gradient(135deg, ${themeTokens.secondary} 0%, ${themeTokens.warning} 100%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        {avgValue.toFixed(1)}
                    </Typography>
                </Box>
            </Box>
        </Card>
    );
};

export default memo(EngagementChart);
