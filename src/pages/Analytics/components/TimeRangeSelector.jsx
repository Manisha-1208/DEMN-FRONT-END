import { Box, Button, alpha, useTheme, useMediaQuery } from '@mui/material';
import { CalendarToday as CalendarIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';

const TimeRangeSelector = ({ timeRange, setTimeRange }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const shouldAnimate = !isMobile && !prefersReducedMotion;

    const ranges = [
        { value: 7, label: '7 Days', shortLabel: '7D' },
        { value: 30, label: '30 Days', shortLabel: '30D' },
        { value: 90, label: '90 Days', shortLabel: '90D' },
    ];

    return (
        <Box
            component={shouldAnimate ? motion.div : 'div'}
            {...(shouldAnimate && {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.3 },
            })}
            sx={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: 4,
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    gap: 1,
                    padding: 1,
                    borderRadius: 3,
                    bgcolor: isDark ? alpha(theme.palette.background.paper, 0.6) : alpha(theme.palette.grey[100], 0.8),
                    backdropFilter: { xs: 'none', md: 'blur(10px)' },
                    border: '1px solid',
                    borderColor: isDark ? alpha(theme.palette.divider, 0.2) : alpha(theme.palette.divider, 0.3),
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                }}
            >
                {ranges.map((range) => {
                    const isSelected = timeRange === range.value;
                    return (
                        <Button
                            key={range.value}
                            component={shouldAnimate ? motion.button : 'button'}
                            {...(shouldAnimate && {
                                whileHover: { scale: isSelected ? 1 : 1.02 },
                                whileTap: { scale: 0.98 },
                            })}
                            onClick={() => setTimeRange(range.value)}
                            startIcon={isSelected ? <CalendarIcon sx={{ fontSize: 18 }} /> : null}
                            sx={{
                                minWidth: { xs: 80, sm: 130, md: 150 },
                                padding: { xs: '10px 16px', md: '12px 24px' },
                                fontSize: { xs: '0.8125rem', md: '0.9375rem' },
                                fontWeight: 700,
                                borderRadius: 2,
                                textTransform: 'none',
                                position: 'relative',
                                overflow: 'hidden',
                                transition: shouldAnimate ? 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
                                border: 'none',
                                ...(isSelected ? {
                                    bgcolor: 'primary.main',
                                    color: 'white',
                                    boxShadow: `0 4px 15px ${alpha(theme.palette.primary.main, 0.4)}`,
                                    '&:hover': {
                                        bgcolor: 'primary.dark',
                                    },
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%)',
                                        pointerEvents: 'none',
                                    },
                                } : {
                                    bgcolor: 'transparent',
                                    color: 'text.primary',
                                    '&:hover': {
                                        bgcolor: isDark ? alpha(theme.palette.primary.main, 0.15) : alpha(theme.palette.primary.main, 0.1),
                                    },
                                }),
                            }}
                        >
                            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                                {range.label}
                            </Box>
                            <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
                                {range.shortLabel}
                            </Box>
                        </Button>
                    );
                })}
            </Box>
        </Box>
    );
};

export default TimeRangeSelector;