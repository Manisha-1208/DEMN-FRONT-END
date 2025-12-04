/**
 * Live Activity Section Component
 * Shows real-time platform activity with animated cards
 */

import { Box, Typography, Card, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import {
    Verified as VerifiedIcon,
    People as UsersIcon,
    Image as PostIcon,
    VideoLibrary as ReelIcon,
} from '@mui/icons-material';
import { pulseGlow } from '../styles/animations';
import { formatNumber } from '../utils/helpers';

const ActivityCard = ({ icon: Icon, title, value, subtitle, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, delay }}
    >
        <Card
            sx={{
                p: { xs: 2.5, md: 3 },
                borderRadius: '20px',
                background: (theme) =>
                    theme.palette.mode === 'dark'
                        ? 'rgba(30, 30, 30, 0.6)'
                        : 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: (theme) =>
                    `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}`,
                transition: 'all 0.3s ease',
                height: '100%',
                '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: (theme) => `0 20px 40px ${theme.palette[color].main}20`,
                    borderColor: (theme) => `${theme.palette[color].main}40`,
                },
            }}
        >
            <Stack spacing={2}>
                <Box
                    sx={{
                        width: 56,
                        height: 56,
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: (theme) =>
                            `linear-gradient(135deg, ${theme.palette[color].main} 0%, ${theme.palette[color].dark} 100%)`,
                        boxShadow: (theme) => `0 8px 24px ${theme.palette[color].main}40`,
                    }}
                >
                    <Icon sx={{ color: 'white', fontSize: 28 }} />
                </Box>
                <Box>
                    <Typography
                        sx={{
                            fontSize: { xs: '0.75rem', sm: '0.8rem' },
                            fontWeight: 600,
                            color: 'text.secondary',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            mb: 0.5,
                        }}
                    >
                        {title}
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: { xs: '1.75rem', sm: '2.25rem' },
                            fontWeight: 800,
                            color: `${color}.main`,
                            lineHeight: 1,
                        }}
                    >
                        {typeof value === 'number' ? formatNumber(value) : value}
                    </Typography>
                    {subtitle && (
                        <Typography
                            sx={{
                                fontSize: '0.75rem',
                                color: 'text.secondary',
                                mt: 0.5,
                            }}
                        >
                            {subtitle}
                        </Typography>
                    )}
                </Box>
            </Stack>
        </Card>
    </motion.div>
);

const LiveActivitySection = ({ platformStats }) => {
    const recent = platformStats?.platform_stats?.recent_24h || {};
    const totals = platformStats?.platform_stats?.totals || {};
    const verification = platformStats?.platform_stats?.verification || {};

    const activities = [
        {
            icon: UsersIcon,
            title: 'New Users Today',
            value: recent.new_users || 0,
            subtitle: 'Joined in last 24h',
            color: 'primary',
        },
        {
            icon: PostIcon,
            title: 'New Posts',
            value: recent.new_posts || 0,
            subtitle: 'Published today',
            color: 'secondary',
        },
        {
            icon: ReelIcon,
            title: 'New Reels',
            value: recent.new_reels || 0,
            subtitle: 'Created today',
            color: 'info',
        },
        {
            icon: VerifiedIcon,
            title: 'Verified Content',
            value: verification.verified || 0,
            subtitle: 'AI fact-checked',
            color: 'success',
        },
    ];

    return (
        <Box
            component="section"
            sx={{
                py: { xs: 6, sm: 8, md: 10 },
                px: { xs: 2, sm: 4 },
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
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                        justifyContent="center"
                        sx={{ mb: 2 }}
                    >
                        <Box
                            sx={{
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                bgcolor: 'success.main',
                                animation: `${pulseGlow} 2s ease-in-out infinite`,
                            }}
                        />
                        <Typography
                            sx={{
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                color: 'success.main',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                            }}
                        >
                            Live Platform Activity
                        </Typography>
                    </Stack>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
                            fontWeight: 800,
                            textAlign: 'center',
                            mb: 2,
                        }}
                    >
                        Happening Right Now
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: { xs: '0.9rem', sm: '1rem' },
                            color: 'text.secondary',
                            textAlign: 'center',
                            maxWidth: 500,
                            mx: 'auto',
                            mb: 6,
                        }}
                    >
                        Real-time glimpse of our growing community sharing verified content
                    </Typography>
                </motion.div>

                {/* Activity Cards Grid */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                        gap: { xs: 2, md: 3 },
                    }}
                >
                    {activities.map((activity) => (
                        <ActivityCard key={activity.title} {...activity} delay={activities.indexOf(activity) * 0.1} />
                    ))}
                </Box>

                {/* Total Stats Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <Card
                        sx={{
                            mt: { xs: 4, md: 6 },
                            p: { xs: 3, md: 4 },
                            borderRadius: '24px',
                            background: (theme) =>
                                `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                            color: 'white',
                            textAlign: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        {/* Decorative elements */}
                        <Box
                            sx={{
                                position: 'absolute',
                                top: '-50%',
                                left: '-10%',
                                width: '40%',
                                height: '200%',
                                background: 'rgba(255,255,255,0.1)',
                                transform: 'rotate(15deg)',
                            }}
                        />
                        <Box
                            sx={{
                                position: 'absolute',
                                top: '-50%',
                                right: '-10%',
                                width: '40%',
                                height: '200%',
                                background: 'rgba(255,255,255,0.05)',
                                transform: 'rotate(-15deg)',
                            }}
                        />

                        <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            spacing={{ xs: 3, sm: 6 }}
                            justifyContent="center"
                            alignItems="center"
                            sx={{ position: 'relative', zIndex: 1 }}
                        >
                            <Box>
                                <Typography
                                    sx={{
                                        fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                                        fontWeight: 800,
                                        lineHeight: 1,
                                    }}
                                >
                                    {formatNumber(totals.content || 0)}
                                </Typography>
                                <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, opacity: 0.9 }}>
                                    Total Content Shared
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    width: { xs: '100%', sm: '1px' },
                                    height: { xs: '1px', sm: '60px' },
                                    bgcolor: 'rgba(255,255,255,0.3)',
                                }}
                            />
                            <Box>
                                <Typography
                                    sx={{
                                        fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                                        fontWeight: 800,
                                        lineHeight: 1,
                                    }}
                                >
                                    {formatNumber(totals.fact_checks || 0)}
                                </Typography>
                                <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, opacity: 0.9 }}>
                                    Facts Verified
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    width: { xs: '100%', sm: '1px' },
                                    height: { xs: '1px', sm: '60px' },
                                    bgcolor: 'rgba(255,255,255,0.3)',
                                }}
                            />
                            <Box>
                                <Typography
                                    sx={{
                                        fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                                        fontWeight: 800,
                                        lineHeight: 1,
                                    }}
                                >
                                    {verification.verification_rate || 0}%
                                </Typography>
                                <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, opacity: 0.9 }}>
                                    Accuracy Rate
                                </Typography>
                            </Box>
                        </Stack>
                    </Card>
                </motion.div>
            </Box>
        </Box>
    );
};

export default LiveActivitySection;
