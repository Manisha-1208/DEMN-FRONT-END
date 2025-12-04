/**
 * Features Showcase Section Component
 * Highlights platform features with engaging visuals
 */

import { Box, Typography, Card, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import {
    Speed as SpeedIcon,
    Psychology as AIIcon,
    Groups as CommunityIcon,
    Visibility as TransparencyIcon,
    Lock as PrivacyIcon,
    AutoAwesome as MagicIcon,
    TrendingUp as GrowthIcon,
} from '@mui/icons-material';

const features = [
    {
        icon: AIIcon,
        title: 'AI-Powered Verification',
        description: 'Advanced Gemini AI analyzes every factual claim in real-time, cross-referencing multiple trusted sources.',
        color: 'primary',
        gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)',
    },
    {
        icon: SpeedIcon,
        title: 'Instant Results',
        description: 'Get verification results in seconds, not hours. Share your truth without delays.',
        color: 'secondary',
        gradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
    },
    {
        icon: TransparencyIcon,
        title: 'Full Transparency',
        description: 'See exactly why content was verified, disputed, or flagged. Complete source citations included.',
        color: 'info',
        gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
    },
    {
        icon: PrivacyIcon,
        title: 'Privacy First',
        description: 'Your data stays yours. Opt-in AI features with complete control over your content.',
        color: 'success',
        gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
    },
    {
        icon: CommunityIcon,
        title: 'Trusted Community',
        description: 'Connect with people who value accuracy. Build meaningful relationships based on truth.',
        color: 'warning',
        gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
    },
    {
        icon: GrowthIcon,
        title: 'Creator Analytics',
        description: 'Deep insights into your content performance. Track engagement, reach, and verification stats.',
        color: 'error',
        gradient: 'linear-gradient(135deg, #F43F5E 0%, #FB7185 100%)',
    },
];

const FeatureCard = ({ feature, index }) => {
    const IconComponent = feature.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
        >
            <Card
                sx={{
                    p: { xs: 3, md: 4 },
                    borderRadius: '24px',
                    height: '100%',
                    background: (theme) =>
                        theme.palette.mode === 'dark'
                            ? 'rgba(30, 30, 30, 0.6)'
                            : 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(20px)',
                    border: (theme) =>
                        `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}`,
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                        transform: 'translateY(-8px)',
                        borderColor: (theme) => `${theme.palette[feature.color].main}50`,
                        boxShadow: (theme) => `0 20px 50px ${theme.palette[feature.color].main}20`,
                        '& .feature-icon': {
                            transform: 'scale(1.1) rotate(5deg)',
                        },
                        '& .feature-glow': {
                            opacity: 0.15,
                        },
                    },
                }}
            >
                {/* Background glow */}
                <Box
                    className="feature-glow"
                    sx={{
                        position: 'absolute',
                        top: '-50%',
                        right: '-50%',
                        width: '100%',
                        height: '100%',
                        background: feature.gradient,
                        borderRadius: '50%',
                        filter: 'blur(60px)',
                        opacity: 0.08,
                        transition: 'opacity 0.4s ease',
                    }}
                />

                <Stack spacing={2.5} sx={{ position: 'relative', zIndex: 1 }}>
                    {/* Icon */}
                    <Box
                        className="feature-icon"
                        sx={{
                            width: 64,
                            height: 64,
                            borderRadius: '18px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: feature.gradient,
                            boxShadow: (theme) => `0 8px 24px ${theme.palette[feature.color].main}40`,
                            transition: 'transform 0.4s ease',
                        }}
                    >
                        <IconComponent sx={{ fontSize: 32, color: 'white' }} />
                    </Box>

                    {/* Title */}
                    <Typography
                        sx={{
                            fontSize: { xs: '1.125rem', md: '1.25rem' },
                            fontWeight: 700,
                            color: 'text.primary',
                        }}
                    >
                        {feature.title}
                    </Typography>

                    {/* Description */}
                    <Typography
                        sx={{
                            fontSize: '0.9rem',
                            color: 'text.secondary',
                            lineHeight: 1.6,
                        }}
                    >
                        {feature.description}
                    </Typography>
                </Stack>
            </Card>
        </motion.div>
    );
};

const FeaturesShowcase = () => {
    return (
        <Box
            component="section"
            sx={{
                py: { xs: 6, sm: 8, md: 10 },
                px: { xs: 2, sm: 4 },
                background: (theme) =>
                    theme.palette.mode === 'dark'
                        ? 'linear-gradient(180deg, transparent 0%, rgba(139, 92, 246, 0.03) 50%, transparent 100%)'
                        : 'linear-gradient(180deg, transparent 0%, rgba(139, 92, 246, 0.02) 50%, transparent 100%)',
            }}
        >
            <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <Stack alignItems="center" sx={{ mb: 6 }}>
                        <Box
                            sx={{
                                width: 48,
                                height: 48,
                                borderRadius: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: (theme) =>
                                    `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                mb: 2,
                            }}
                        >
                            <MagicIcon sx={{ color: 'white', fontSize: 24 }} />
                        </Box>
                        <Typography
                            variant="h2"
                            sx={{
                                fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
                                fontWeight: 800,
                                textAlign: 'center',
                                mb: 2,
                            }}
                        >
                            Why D.E.M.N is{' '}
                            <Box
                                component="span"
                                sx={{
                                    background: (theme) =>
                                        `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                Different
                            </Box>
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: { xs: '0.9rem', sm: '1rem' },
                                color: 'text.secondary',
                                textAlign: 'center',
                                maxWidth: 600,
                                mx: 'auto',
                            }}
                        >
                            Built for a world where truth matters. Every feature designed to foster authentic connections.
                        </Typography>
                    </Stack>
                </motion.div>

                {/* Features Grid */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, 1fr)',
                            lg: 'repeat(3, 1fr)',
                        },
                        gap: { xs: 2, md: 3 },
                    }}
                >
                    {features.map((feature, index) => (
                        <FeatureCard key={feature.title} feature={feature} index={index} />
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export default FeaturesShowcase;
