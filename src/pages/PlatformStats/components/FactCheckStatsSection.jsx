/**
 * Fact Check Stats Section Component
 * Visualizes fact-checking statistics with charts and progress indicators
 */

import { Box, Typography, Card, Stack, LinearProgress, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import {
    CheckCircle as VerifiedIcon,
    Error as DisputedIcon,
    HelpOutline as UnverifiedIcon,
    Info as NoClaimsIcon,
    Person as PersonalIcon,
    Shield as ShieldIcon,
    Analytics as AnalyticsIcon,
} from '@mui/icons-material';
// Animation imports available if needed
import { formatNumber, formatPercentage, calculatePercentage } from '../utils/helpers';

const StatBar = ({ label, value, total, color, icon: Icon, delay }) => {
    const percentage = calculatePercentage(value, total);

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
        >
            <Box sx={{ mb: 3 }}>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 1 }}
                >
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <Icon sx={{ fontSize: 20, color: `${color}.main` }} />
                        <Typography
                            sx={{
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                color: 'text.primary',
                            }}
                        >
                            {label}
                        </Typography>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography
                            sx={{
                                fontSize: '0.875rem',
                                fontWeight: 700,
                                color: `${color}.main`,
                            }}
                        >
                            {formatNumber(value)}
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '0.75rem',
                                color: 'text.secondary',
                            }}
                        >
                            ({formatPercentage(percentage)})
                        </Typography>
                    </Stack>
                </Stack>
                <LinearProgress
                    variant="determinate"
                    value={percentage}
                    sx={{
                        height: 10,
                        borderRadius: '5px',
                        bgcolor: (theme) =>
                            theme.palette.mode === 'dark'
                                ? 'rgba(255,255,255,0.1)'
                                : 'rgba(0,0,0,0.06)',
                        '& .MuiLinearProgress-bar': {
                            borderRadius: '5px',
                            background: (theme) =>
                                `linear-gradient(90deg, ${theme.palette[color].main} 0%, ${theme.palette[color].light} 100%)`,
                        },
                    }}
                />
            </Box>
        </motion.div>
    );
};

const FactCheckStatsSection = ({ factCheckStats }) => {
    const stats = factCheckStats || {};
    const distribution = stats.status_distribution || {};
    const totalChecks = stats.total_fact_checks || 0;

    const statusData = [
        {
            label: 'Verified',
            value: distribution.verified || 0,
            color: 'success',
            icon: VerifiedIcon,
            description: 'Content confirmed as accurate',
        },
        {
            label: 'Disputed',
            value: distribution.disputed || 0,
            color: 'error',
            icon: DisputedIcon,
            description: 'Claims found to be inaccurate',
        },
        {
            label: 'Unverified',
            value: distribution.unverified || 0,
            color: 'warning',
            icon: UnverifiedIcon,
            description: 'Unable to confirm or deny',
        },
        {
            label: 'No Claims',
            value: distribution.no_claims || 0,
            color: 'info',
            icon: NoClaimsIcon,
            description: 'No factual claims detected',
        },
        {
            label: 'Personal',
            value: distribution.personal || 0,
            color: 'secondary',
            icon: PersonalIcon,
            description: 'Personal opinions/expressions',
        },
    ];

    const keyMetrics = [
        {
            label: 'Total Fact Checks',
            value: totalChecks,
            icon: ShieldIcon,
            color: 'primary',
        },
        {
            label: 'Claims Analyzed',
            value: stats.total_claims || 0,
            icon: AnalyticsIcon,
            color: 'info',
        },
        {
            label: 'Accuracy Rate',
            value: `${stats.accuracy_rate || 0}%`,
            icon: VerifiedIcon,
            color: 'success',
        },
        {
            label: 'Avg Claims/Content',
            value: stats.avg_claims_per_content || 0,
            icon: NoClaimsIcon,
            color: 'secondary',
        },
    ];

    return (
        <Box
            component="section"
            sx={{
                py: { xs: 6, sm: 8, md: 10 },
                px: { xs: 2, sm: 4 },
                background: (theme) =>
                    theme.palette.mode === 'dark'
                        ? 'linear-gradient(180deg, rgba(139, 92, 246, 0.05) 0%, transparent 100%)'
                        : 'linear-gradient(180deg, rgba(139, 92, 246, 0.03) 0%, transparent 100%)',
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
                        <Chip
                            icon={<ShieldIcon sx={{ fontSize: 18 }} />}
                            label="AI-Powered Verification"
                            sx={{
                                mb: 2,
                                py: 2,
                                px: 1,
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                background: (theme) =>
                                    `linear-gradient(135deg, ${theme.palette.success.main}20 0%, ${theme.palette.info.main}20 100%)`,
                                border: (theme) => `1px solid ${theme.palette.success.main}40`,
                                color: 'success.main',
                            }}
                        />
                        <Typography
                            variant="h2"
                            sx={{
                                fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
                                fontWeight: 800,
                                textAlign: 'center',
                                mb: 2,
                            }}
                        >
                            Fact-Checking{' '}
                            <Box
                                component="span"
                                sx={{
                                    background: (theme) =>
                                        `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.info.main} 100%)`,
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                Transparency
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
                            Every piece of content goes through our AI verification system.
                            Here&apos;s how our community&apos;s content breaks down.
                        </Typography>
                    </Stack>
                </motion.div>

                {/* Key Metrics */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                        gap: { xs: 2, md: 3 },
                        mb: { xs: 4, md: 6 },
                    }}
                >
                    {keyMetrics.map((metric) => {
                        const IconComponent = metric.icon;
                        const metricIndex = keyMetrics.findIndex(m => m.label === metric.label);
                        return (
                            <motion.div
                                key={metric.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: metricIndex * 0.1 }}
                            >
                                <Card
                                    sx={{
                                        p: { xs: 2, md: 3 },
                                        borderRadius: '16px',
                                        textAlign: 'center',
                                        background: (theme) =>
                                            theme.palette.mode === 'dark'
                                                ? 'rgba(30, 30, 30, 0.6)'
                                                : 'rgba(255, 255, 255, 0.8)',
                                        backdropFilter: 'blur(20px)',
                                        border: (theme) =>
                                            `1px solid ${theme.palette[metric.color].main}30`,
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                            borderColor: (theme) => `${theme.palette[metric.color].main}60`,
                                        },
                                    }}
                                >
                                    <IconComponent
                                        sx={{
                                            fontSize: 32,
                                            color: `${metric.color}.main`,
                                            mb: 1,
                                        }}
                                    />
                                    <Typography
                                        sx={{
                                            fontSize: { xs: '1.5rem', md: '2rem' },
                                            fontWeight: 800,
                                            color: `${metric.color}.main`,
                                            lineHeight: 1,
                                        }}
                                    >
                                        {typeof metric.value === 'number'
                                            ? formatNumber(metric.value)
                                            : metric.value}
                                    </Typography>
                                    <Typography
                                        sx={{
                                            fontSize: '0.75rem',
                                            fontWeight: 600,
                                            color: 'text.secondary',
                                            mt: 0.5,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.03em',
                                        }}
                                    >
                                        {metric.label}
                                    </Typography>
                                </Card>
                            </motion.div>
                        );
                    })}
                </Box>

                {/* Status Distribution */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Card
                        sx={{
                            p: { xs: 3, md: 4 },
                            borderRadius: '24px',
                            background: (theme) =>
                                theme.palette.mode === 'dark'
                                    ? 'rgba(30, 30, 30, 0.6)'
                                    : 'rgba(255, 255, 255, 0.8)',
                            backdropFilter: 'blur(20px)',
                            border: (theme) =>
                                `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}`,
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: '1.25rem',
                                fontWeight: 700,
                                mb: 3,
                            }}
                        >
                            Content Status Distribution
                        </Typography>

                        {statusData.map((status, index) => (
                            <StatBar
                                key={status.label}
                                label={status.label}
                                value={status.value}
                                total={totalChecks}
                                color={status.color}
                                icon={status.icon}
                                delay={index * 0.1}
                            />
                        ))}

                        {/* Legend */}
                        <Box
                            sx={{
                                mt: 4,
                                pt: 3,
                                borderTop: (theme) =>
                                    `1px solid ${theme.palette.divider}`,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: '0.875rem',
                                    fontWeight: 600,
                                    color: 'text.secondary',
                                    mb: 2,
                                }}
                            >
                                What do these mean?
                            </Typography>
                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                                    gap: 2,
                                }}
                            >
                                {statusData.slice(0, 3).map((status) => {
                                    const IconComponent = status.icon;
                                    return (
                                        <Stack
                                            key={status.label}
                                            direction="row"
                                            spacing={1}
                                            alignItems="flex-start"
                                        >
                                            <IconComponent
                                                sx={{ fontSize: 18, color: `${status.color}.main`, mt: 0.25 }}
                                            />
                                            <Box>
                                                <Typography
                                                    sx={{
                                                        fontSize: '0.8rem',
                                                        fontWeight: 600,
                                                        color: 'text.primary',
                                                    }}
                                                >
                                                    {status.label}
                                                </Typography>
                                                <Typography
                                                    sx={{
                                                        fontSize: '0.75rem',
                                                        color: 'text.secondary',
                                                    }}
                                                >
                                                    {status.description}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    );
                                })}
                            </Box>
                        </Box>
                    </Card>
                </motion.div>
            </Box>
        </Box>
    );
};

export default FactCheckStatsSection;
