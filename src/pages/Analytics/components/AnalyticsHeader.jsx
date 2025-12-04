import { Box, Typography, Card, Chip, Stack, alpha } from '@mui/material';
import {
    Assessment as AnalyticsIcon,
    TrendingUp as TrendingIcon,
    CalendarToday as CalendarIcon,
    FiberManualRecord as LiveIcon,
} from '@mui/icons-material';
import { getTimeRangeLabel } from '../utils/helpers';
import { motion } from 'framer-motion';

const AnalyticsHeader = ({ timeRange }) => {

    const currentDate = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });

    // Floating orb animation variants
    const orbVariants = {
        animate: (i) => ({
            y: [0, -15, 0],
            x: [0, i % 2 === 0 ? 10 : -10, 0],
            scale: [1, 1.1, 1],
            transition: {
                duration: 4 + i,
                repeat: Infinity,
                ease: 'easeInOut',
            },
        }),
    };

    return (
        <Card
            sx={{
                background: (theme) =>
                    `linear-gradient(-45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`,
                backgroundSize: '400% 400%',
                animation: 'gradientShift 15s ease infinite',
                '@keyframes gradientShift': {
                    '0%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                    '100%': { backgroundPosition: '0% 50%' },
                },
                padding: { xs: 2, sm: 3, md: 4 },
                borderRadius: 4,
                color: 'white',
                boxShadow: '0 12px 40px rgba(0, 0, 0, 0.2)',
                border: '1px solid',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                position: 'relative',
                overflow: 'hidden',
                marginBottom: 3,
            }}
        >
            {/* Animated floating orbs */}
            {[0, 1, 2].map((i) => (
                <Box
                    key={i}
                    component={motion.div}
                    custom={i}
                    variants={orbVariants}
                    animate="animate"
                    sx={{
                        position: 'absolute',
                        width: { xs: 80, md: 120 + i * 40 },
                        height: { xs: 80, md: 120 + i * 40 },
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${alpha('#fff', 0.15)} 0%, transparent 70%)`,
                        filter: 'blur(2px)',
                        top: i === 0 ? '-10%' : i === 1 ? '60%' : '20%',
                        right: i === 0 ? '5%' : i === 1 ? '-5%' : '70%',
                        pointerEvents: 'none',
                    }}
                />
            ))}
            <Stack
                direction={{ xs: 'column', md: 'row' }}
                alignItems="center"
                justifyContent="center"
                spacing={2}
                sx={{
                    marginBottom: 2,
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1
                }}
            >
                <Box
                    component={motion.div}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    sx={{
                        bgcolor: 'rgba(255, 255, 255, 0.25)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: 3,
                        padding: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                    }}
                >
                    <AnalyticsIcon sx={{ fontSize: { xs: 32, sm: 40 } }} />
                </Box>
                <Box>
                    <Typography
                        component={motion.h3}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        variant="h3"
                        sx={{
                            fontWeight: 800,
                            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2.5rem' },
                            marginBottom: 0.5,
                            textShadow: '0 4px 12px rgba(0,0,0,0.2)',
                            letterSpacing: '-0.5px',
                        }}
                    >
                        Analytics Dashboard
                    </Typography>
                    <Typography
                        component={motion.p}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        variant="body1"
                        sx={{
                            opacity: 0.95,
                            fontSize: { xs: '0.875rem', sm: '0.9375rem', md: '1.0625rem' },
                            fontWeight: 500,
                        }}
                    >
                        Comprehensive performance insights and metrics
                    </Typography>
                </Box>
            </Stack>

            <Box
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: 1.5,
                    marginTop: 2,
                    paddingTop: 2,
                    borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                    position: 'relative',
                    zIndex: 1
                }}
            >
                <Chip
                    component={motion.div}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    icon={<TrendingIcon />}
                    label={`Period: ${getTimeRangeLabel(timeRange)}`}
                    sx={{
                        bgcolor: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        padding: '4px 8px',
                        '& .MuiChip-icon': { color: 'white' },
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        transition: 'all 0.2s ease',
                    }}
                />
                <Chip
                    component={motion.div}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    icon={<CalendarIcon sx={{ fontSize: 16 }} />}
                    label={`Generated: ${currentDate}`}
                    sx={{
                        bgcolor: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        padding: '4px 8px',
                        '& .MuiChip-icon': { color: 'white' },
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        transition: 'all 0.2s ease',
                    }}
                />
                <Chip
                    component={motion.div}
                    whileHover={{ scale: 1.05, y: -2 }}
                    animate={{
                        boxShadow: [
                            '0 0 0 0 rgba(255, 255, 255, 0.4)',
                            '0 0 0 8px rgba(255, 255, 255, 0)',
                        ]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    icon={<LiveIcon sx={{ fontSize: 10, color: '#4ade80 !important' }} />}
                    label="Live Data"
                    sx={{
                        bgcolor: 'rgba(74, 222, 128, 0.25)',
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                        padding: '4px 8px',
                        '& .MuiChip-icon': {
                            color: '#4ade80',
                            animation: 'pulse 1s infinite',
                        },
                        border: '1px solid rgba(74, 222, 128, 0.4)',
                        '@keyframes pulse': {
                            '0%, 100%': { opacity: 1 },
                            '50%': { opacity: 0.5 },
                        },
                    }}
                />
            </Box>
        </Card>
    );
};

export default AnalyticsHeader;