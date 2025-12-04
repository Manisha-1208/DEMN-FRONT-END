import { Card, Typography, Box, Grid, Stack, alpha, useTheme } from '@mui/material';
import { Public as PlatformIcon, Search as SearchIcon, Assessment as AssessmentIcon, CheckCircle as CheckIcon } from '@mui/icons-material';
import useThemeTokens from '../../../hooks/useThemeTokens';
import { motion } from 'framer-motion';

const PlatformStats = ({ factCheckStats }) => {
    const themeTokens = useThemeTokens();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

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

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { type: 'spring', stiffness: 100, damping: 12 },
        },
    };

    return (
        <Card
            component={motion.div}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            sx={{
                bgcolor: isDark ? alpha(theme.palette.background.paper, 0.8) : 'background.paper',
                backdropFilter: 'blur(10px)',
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
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: 2 }}>
                <Box
                    component={motion.div}
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    sx={{
                        background: `linear-gradient(135deg, ${alpha(themeTokens.primary, 0.2)} 0%, ${alpha(themeTokens.secondary, 0.2)} 100%)`,
                        borderRadius: 2.5,
                        padding: 1.25,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${alpha(themeTokens.primary, 0.3)}`,
                    }}
                >
                    <PlatformIcon sx={{ fontSize: 24, color: 'primary.main' }} />
                </Box>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
                        Platform Insights
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Global fact-check statistics
                    </Typography>
                </Box>
            </Stack>

            <Grid
                container
                spacing={{ xs: 2, sm: 2.5 }}
                justifyContent="center"
                component={motion.div}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {stats.map((stat, index) => (
                    <Grid item xs={12} sm={4} key={index}>
                        <Box
                            component={motion.div}
                            variants={cardVariants}
                            whileHover={{
                                y: -8,
                                scale: 1.03,
                                boxShadow: `0 20px 40px ${stat.shadowColor}`,
                            }}
                            whileTap={{ scale: 0.98 }}
                            sx={{
                                padding: { xs: 2, sm: 2.5, md: 3 },
                                background: stat.gradient,
                                borderRadius: 3,
                                textAlign: 'center',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden',
                                boxShadow: `0 8px 25px ${stat.shadowColor}`,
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
                                component={motion.div}
                                whileHover={{ rotate: [0, -10, 10, 0] }}
                                sx={{
                                    marginBottom: 2,
                                    display: 'flex',
                                    justifyContent: 'center',
                                }}
                            >
                                <Box
                                    sx={{
                                        bgcolor: 'rgba(255, 255, 255, 0.25)',
                                        backdropFilter: 'blur(8px)',
                                        borderRadius: 3,
                                        padding: 1.5,
                                        display: 'inline-flex',
                                        border: '1px solid rgba(255, 255, 255, 0.3)',
                                    }}
                                >
                                    <stat.icon sx={{ fontSize: { xs: 32, sm: 36, md: 40 }, color: 'white' }} />
                                </Box>
                            </Box>
                            <Typography
                                sx={{
                                    fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                                    color: 'rgba(255, 255, 255, 0.9)',
                                    marginBottom: 1,
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px',
                                    fontWeight: 700,
                                }}
                            >
                                {stat.label}
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: { xs: '1.75rem', sm: '2rem', md: '2.25rem' },
                                    fontWeight: 800,
                                    color: 'white',
                                    textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                                    letterSpacing: '-0.5px',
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