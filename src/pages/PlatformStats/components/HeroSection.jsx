/**
 * Hero Section Component
 * Eye-catching hero with animated stats counters and CTA
 */

import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Button, Stack, Chip } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import {
    RocketLaunch as RocketIcon,
    VerifiedUser as VerifiedIcon,
    Bolt as BoltIcon,
    ArrowForward as ArrowIcon,
} from '@mui/icons-material';
import { gradientShift, pulseGlow } from '../styles/animations';
import { formatNumber } from '../utils/helpers';

// Animated counter component
const AnimatedCounter = ({ value, duration = 2000 }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    useEffect(() => {
        if (!isInView) return;

        let startTime;
        const startValue = 0;
        const endValue = typeof value === 'number' ? value : parseInt(value) || 0;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Easing function for smooth deceleration
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(startValue + (endValue - startValue) * easeOut);

            setDisplayValue(current);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isInView, value, duration]);

    return <span ref={ref}>{formatNumber(displayValue)}</span>;
};

const HeroSection = ({ platformStats }) => {
    const stats = platformStats?.platform_stats?.totals || {};
    const verification = platformStats?.platform_stats?.verification || {};

    const highlights = [
        { icon: VerifiedIcon, text: 'AI-Powered Fact Checking' },
        { icon: BoltIcon, text: 'Real-Time Verification' },
        { icon: RocketIcon, text: 'Instant Publishing' },
    ];

    return (
        <Box
            component="section"
            sx={{
                position: 'relative',
                minHeight: { xs: 'auto', md: '90vh' },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                py: { xs: 6, sm: 8, md: 12 },
                px: { xs: 2, sm: 4 },
            }}
        >
            <Box
                sx={{
                    maxWidth: 1200,
                    width: '100%',
                    textAlign: 'center',
                }}
            >
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Chip
                        icon={<VerifiedIcon sx={{ fontSize: 18 }} />}
                        label="Trusted by Truth Seekers"
                        sx={{
                            mb: 3,
                            py: 2.5,
                            px: 1,
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            background: (theme) =>
                                `linear-gradient(135deg, ${theme.palette.primary.main}20 0%, ${theme.palette.secondary.main}20 100%)`,
                            border: (theme) => `1px solid ${theme.palette.primary.main}40`,
                            color: 'primary.main',
                            '& .MuiChip-icon': {
                                color: 'primary.main',
                            },
                        }}
                    />
                </motion.div>

                {/* Main Headline */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: '2.25rem', sm: '3rem', md: '4rem', lg: '4.5rem' },
                            fontWeight: 900,
                            lineHeight: 1.1,
                            letterSpacing: '-0.02em',
                            mb: 3,
                        }}
                    >
                        Where Truth
                        <br />
                        <Box
                            component="span"
                            sx={{
                                background: (theme) =>
                                    `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                backgroundSize: '200% 200%',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                animation: `${gradientShift} 4s ease-in-out infinite`,
                            }}
                        >
                            Becomes Viral
                        </Box>
                    </Typography>
                </motion.div>

                {/* Subheadline */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Typography
                        variant="h6"
                        sx={{
                            color: 'text.secondary',
                            fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
                            fontWeight: 400,
                            maxWidth: 600,
                            mx: 'auto',
                            mb: 4,
                            lineHeight: 1.6,
                        }}
                    >
                        Join the social network where every factual claim is verified by AI.
                        Share confidently. Connect authentically.
                    </Typography>
                </motion.div>

                {/* Feature highlights */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <Stack
                        direction="row"
                        spacing={2}
                        justifyContent="center"
                        flexWrap="wrap"
                        sx={{ mb: 5, gap: 1.5 }}
                    >
                        {highlights.map((item, index) => {
                            const IconComponent = item.icon;
                            return (
                                <Chip
                                    key={index}
                                    icon={<IconComponent sx={{ fontSize: 16 }} />}
                                    label={item.text}
                                    variant="outlined"
                                    sx={{
                                        py: 2,
                                        fontSize: '0.8125rem',
                                        fontWeight: 500,
                                        borderColor: 'divider',
                                        '&:hover': {
                                            borderColor: 'primary.main',
                                            bgcolor: 'primary.main',
                                            color: 'white',
                                            '& .MuiChip-icon': {
                                                color: 'white',
                                            },
                                        },
                                        transition: 'all 0.3s ease',
                                    }}
                                />
                            );
                        })}
                    </Stack>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={2}
                        justifyContent="center"
                        sx={{ mb: 6 }}
                    >
                        <Button
                            component={Link}
                            to="/register"
                            variant="contained"
                            size="large"
                            endIcon={<ArrowIcon />}
                            sx={{
                                py: 1.75,
                                px: 4,
                                fontSize: '1rem',
                                fontWeight: 600,
                                borderRadius: '12px',
                                background: (theme) =>
                                    `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                boxShadow: (theme) => `0 8px 32px ${theme.palette.primary.main}40`,
                                '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: (theme) => `0 12px 40px ${theme.palette.primary.main}50`,
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Start Sharing Truth
                        </Button>
                        <Button
                            component={Link}
                            to="/login"
                            variant="outlined"
                            size="large"
                            sx={{
                                py: 1.75,
                                px: 4,
                                fontSize: '1rem',
                                fontWeight: 600,
                                borderRadius: '12px',
                                borderWidth: '2px',
                                '&:hover': {
                                    borderWidth: '2px',
                                    transform: 'translateY(-2px)',
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Sign In
                        </Button>
                    </Stack>
                </motion.div>

                {/* Live Stats Counter */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                            gap: { xs: 2, md: 4 },
                            maxWidth: 900,
                            mx: 'auto',
                            p: { xs: 3, md: 4 },
                            borderRadius: '24px',
                            background: (theme) =>
                                theme.palette.mode === 'dark'
                                    ? 'rgba(30, 30, 30, 0.6)'
                                    : 'rgba(255, 255, 255, 0.6)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            border: (theme) =>
                                `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}`,
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                            animation: `${pulseGlow} 4s ease-in-out infinite`,
                        }}
                    >
                        {[
                            { label: 'Active Users', value: stats.users || 0, color: 'primary.main' },
                            { label: 'Posts Shared', value: stats.posts || 0, color: 'secondary.main' },
                            { label: 'Facts Verified', value: stats.fact_checks || 0, color: 'success.main' },
                            { label: 'Accuracy Rate', value: verification.verification_rate || 0, suffix: '%', color: 'info.main' },
                        ].map((stat, index) => (
                            <Box
                                key={index}
                                component={motion.div}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                                sx={{ textAlign: 'center' }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
                                        fontWeight: 800,
                                        color: stat.color,
                                        lineHeight: 1,
                                        mb: 0.5,
                                    }}
                                >
                                    <AnimatedCounter value={stat.value} />
                                    {stat.suffix || ''}
                                </Typography>
                                <Typography
                                    sx={{
                                        fontSize: { xs: '0.7rem', sm: '0.8rem' },
                                        fontWeight: 600,
                                        color: 'text.secondary',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                    }}
                                >
                                    {stat.label}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </motion.div>
            </Box>
        </Box>
    );
};

export default HeroSection;
