/**
 * Platform Stats Page
 * 
 * A beautiful, immersive marketing-style page showcasing platform statistics.
 * Designed to intrigue new users and demonstrate the platform's capabilities.
 * 
 * Uses data from:
 * - /api/analytics/platform - Overall platform statistics
 * - /api/analytics/trending - Trending content
 * - /api/analytics/fact-check-stats - Fact-checking statistics
 */

import { useState, useEffect, useCallback } from 'react';
import { Box, Alert, AlertTitle, Button, Typography } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Error as ErrorIcon, Refresh as RefreshIcon } from '@mui/icons-material';

// API Service
import { publicAnalyticsAPI } from '../../services/publicAnalytics.jsx';

// Components
import {
    AnimatedBackground,
    HeroSection,
    LiveActivitySection,
    FactCheckStatsSection,
    TrendingContentSection,
    FeaturesShowcase,
    CTASection,
    Footer,
    LoadingSkeleton,
} from './components';

const PlatformStats = () => {
    // State
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [platformStats, setPlatformStats] = useState(null);
    const [trendingData, setTrendingData] = useState(null);
    const [factCheckStats, setFactCheckStats] = useState(null);

    // Fetch all data
    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            // Fetch all data in parallel
            const [platform, trending, factCheck] = await Promise.all([
                publicAnalyticsAPI.getPlatformStats(),
                publicAnalyticsAPI.getTrending({ limit: 10 }),
                publicAnalyticsAPI.getFactCheckStats({ days: 30 }),
            ]);

            setPlatformStats(platform);
            setTrendingData(trending);
            setFactCheckStats(factCheck);
        } catch (err) {
            console.error('Error fetching platform stats:', err);

            // Handle rate limiting
            if (err.isRateLimited) {
                setError('Too many requests. Please wait a moment and try again.');
            } else {
                setError(err.response?.data?.error || 'Failed to load platform statistics');
            }
        } finally {
            setLoading(false);
        }
    }, []);

    // Set page title and fetch data on mount
    useEffect(() => {
        document.title = 'Platform Stats | D.E.M.N - Truth in Numbers';
        fetchData();
    }, [fetchData]);

    // Auto-refresh every 60 seconds (matching cache TTL)
    useEffect(() => {
        const interval = setInterval(() => {
            fetchData();
        }, 60000);

        return () => clearInterval(interval);
    }, [fetchData]);

    // Loading state
    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: '100vh',
                    bgcolor: 'background.default',
                    position: 'relative',
                }}
            >
                <AnimatedBackground />
                <LoadingSkeleton />
            </Box>
        );
    }

    // Error state
    if (error) {
        return (
            <Box
                sx={{
                    minHeight: '100vh',
                    bgcolor: 'background.default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 4,
                    position: 'relative',
                }}
            >
                <AnimatedBackground />
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <Alert
                        severity="error"
                        icon={<ErrorIcon sx={{ fontSize: 32 }} />}
                        sx={{
                            maxWidth: 500,
                            borderRadius: '20px',
                            p: 4,
                            backdropFilter: 'blur(20px)',
                            background: (theme) =>
                                theme.palette.mode === 'dark'
                                    ? 'rgba(30, 30, 30, 0.9)'
                                    : 'rgba(255, 255, 255, 0.9)',
                            border: (theme) =>
                                `1px solid ${theme.palette.error.main}40`,
                            '& .MuiAlert-icon': {
                                alignItems: 'center',
                            },
                            '& .MuiAlert-message': {
                                width: '100%',
                            },
                        }}
                    >
                        <AlertTitle
                            sx={{
                                fontSize: '1.25rem',
                                fontWeight: 700,
                                mb: 1,
                            }}
                        >
                            Unable to Load Stats
                        </AlertTitle>
                        <Typography
                            sx={{
                                fontSize: '0.9rem',
                                color: 'text.secondary',
                                mb: 3,
                            }}
                        >
                            {error}
                        </Typography>
                        <Button
                            variant="contained"
                            color="error"
                            onClick={fetchData}
                            startIcon={<RefreshIcon />}
                            sx={{
                                borderRadius: '12px',
                                fontWeight: 600,
                            }}
                        >
                            Try Again
                        </Button>
                    </Alert>
                </motion.div>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: 'background.default',
                color: 'text.primary',
                overflow: 'hidden',
                position: 'relative',
            }}
        >
            {/* Animated Background */}
            <AnimatedBackground />

            {/* Main Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key="content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Hero Section with Live Stats */}
                    <HeroSection platformStats={platformStats} />

                    {/* Live Activity Section */}
                    <LiveActivitySection platformStats={platformStats} />

                    {/* Features Showcase */}
                    <FeaturesShowcase />

                    {/* Fact Check Statistics */}
                    <FactCheckStatsSection factCheckStats={factCheckStats} />

                    {/* Trending Content */}
                    <TrendingContentSection trendingData={trendingData} />

                    {/* Call to Action */}
                    <CTASection />

                    {/* Footer */}
                    <Footer />
                </motion.div>
            </AnimatePresence>
        </Box>
    );
};

export default PlatformStats;
