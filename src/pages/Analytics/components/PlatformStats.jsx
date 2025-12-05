import { Card, Typography, Box, Grid, Stack, alpha, useTheme, useMediaQuery } from '@mui/material';
import { Public as PlatformIcon, Search as SearchIcon, Assessment as AssessmentIcon, CheckCircle as CheckIcon } from '@mui/icons-material';
import useThemeTokens from '../../../hooks/useThemeTokens';
import { motion } from 'framer-motion';

const PlatformStats = ({ factCheckStats }) => {
    const themeTokens = useThemeTokens();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const shouldAnimate = !isMobile && !prefersReducedMotion;

    const stats = [
        {
            label: 'Total Fact-Checks',
            value: factCheckStats.total_fact_checks,
            icon: SearchIcon,
            color: themeTokens.primary,
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            shadowColor: 'rgba(102, 126, 234, 0.4)',
        },
        {
            label: 'Claims Analyzed',
            value: factCheckStats.total_claims,
            icon: AssessmentIcon,
            color: themeTokens.secondary,
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            shadowColor: 'rgba(240, 147, 251, 0.4)',
        },
        {
            label: 'Platform Accuracy',
            value: factCheckStats.accuracy_rate
                ? `${factCheckStats.accuracy_rate.toFixed(1)}%`
                : 'N/A',
            icon: CheckIcon,
            color: themeTokens.success,
            gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            shadowColor: 'rgba(67, 233, 123, 0.4)',
        },
    ];

    // Animation variants - simplified and conditional
    const containerVariants = shouldAnimate ? {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
        },
    } : {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
    };

    const cardVariants = shouldAnimate ? {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.2 },
        },
    } : {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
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
                padding: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 4,
                boxShadow: isDark
                    ? '0 8px 32px rgba(0, 0, 0, 0.3)'
                    : '0 8px 32px rgba(0, 0, 0, 0.08)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #667eea, #f093fb, #43e97b)',
                },
            }}
        >
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: { xs: 1.5, sm: 2 } }}>
                <Box
                    component={shouldAnimate ? motion.div : 'div'}
                    {...(shouldAnimate && {
                        animate: { rotate: [0, 360] },
                        transition: { duration: 30, repeat: Infinity, ease: 'linear' },
                    })}
                    sx={{
                        background: `linear-gradient(135deg, ${alpha(themeTokens.primary, 0.2)} 0%, ${alpha(themeTokens.secondary, 0.2)} 100%)`,
                        borderRadius: { xs: 2, sm: 2.5 },
                        padding: { xs: 0.75, sm: 1.25 },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${alpha(themeTokens.primary, 0.3)}`,
                        flexShrink: 0,
                    }}
                >
                    <PlatformIcon sx={{ fontSize: { xs: 18, sm: 24 }, color: 'primary.main' }} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                    <Typography 
                        variant="h6" 
                        sx={{ 
                            fontWeight: 700, 
                            color: 'text.primary', 
                            lineHeight: 1.2,
                            fontSize: { xs: '1rem', sm: '1.25rem' },
                        }}
                    >
                        Platform Insights
                    </Typography>
                    <Typography 
                        variant="caption" 
                        color="text.secondary"
                        sx={{
                            fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                            display: { xs: 'none', sm: 'block' },
                        }}
                    >
                        Global fact-check statistics
                    </Typography>
                </Box>
            </Stack>

            <Grid
                container
                spacing={{ xs: 1.5, sm: 2.5 }}
                justifyContent="center"
                component={shouldAnimate ? motion.div : 'div'}
                {...(shouldAnimate && {
                    variants: containerVariants,
                    initial: "hidden",
                    animate: "visible",
                })}
            >
                {stats.map((stat, index) => (
                    <Grid item xs={6} sm={4} key={index}>
                        <Box
                            component={shouldAnimate ? motion.div : 'div'}
                            {...(shouldAnimate && {
                                variants: cardVariants,
                                whileHover: {
                                    y: -4,
                                    scale: 1.02,
                                },
                                whileTap: { scale: 0.98 },
                            })}
                            sx={{
                                padding: { xs: 1.5, sm: 2.5, md: 3 },
                                background: stat.gradient,
                                borderRadius: { xs: 2, sm: 3 },
                                textAlign: 'center',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden',
                                boxShadow: `0 8px 25px ${stat.shadowColor}`,
                                transition: shouldAnimate ? 'transform 0.2s ease, box-shadow 0.2s ease' : 'none',
                                willChange: shouldAnimate ? 'transform' : 'auto',
                                minHeight: { xs: 140, sm: 'auto' },
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                '&:hover': shouldAnimate ? {
                                    boxShadow: `0 12px 30px ${stat.shadowColor}`,
                                } : {},
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)',
                                    pointerEvents: 'none',
                                },
                            }}
                        >
                            <Box
                                component={shouldAnimate ? motion.div : 'div'}
                                {...(shouldAnimate && {
                                    whileHover: { rotate: [0, -5, 5, 0] },
                                })}
                                sx={{
                                    marginBottom: { xs: 1, sm: 2 },
                                    display: 'flex',
                                    justifyContent: 'center',
                                }}
                            >
                                <Box
                                    sx={{
                                        bgcolor: 'rgba(255, 255, 255, 0.25)',
                                        backdropFilter: { xs: 'none', md: 'blur(8px)' },
                                        borderRadius: { xs: 2, sm: 3 },
                                        padding: { xs: 1, sm: 1.5 },
                                        display: 'inline-flex',
                                        border: '1px solid rgba(255, 255, 255, 0.3)',
                                    }}
                                >
                                    <stat.icon sx={{ fontSize: { xs: 20, sm: 36, md: 40 }, color: 'white' }} />
                                </Box>
                            </Box>
                            <Typography
                                sx={{
                                    fontSize: { xs: '0.625rem', sm: '0.75rem' },
                                    color: 'rgba(255, 255, 255, 0.9)',
                                    marginBottom: { xs: 0.5, sm: 1 },
                                    textTransform: 'uppercase',
                                    letterSpacing: { xs: '0.5px', sm: '1px' },
                                    fontWeight: 700,
                                    lineHeight: 1.2,
                                }}
                            >
                                {stat.label}
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: { xs: '1.25rem', sm: '2rem', md: '2.25rem' },
                                    fontWeight: 800,
                                    color: 'white',
                                    textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                                    letterSpacing: '-0.5px',
                                    lineHeight: 1.2,
                                }}
                            >
                                {stat.value}
                            </Typography>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </Card>
    );
};

export default PlatformStats;