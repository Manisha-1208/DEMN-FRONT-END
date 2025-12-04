import { memo, useMemo } from 'react';
import { Box, Typography, Card, Stack, Chip, useTheme, alpha } from '@mui/material';
import {
    CheckCircle as VerifiedIcon,
    Error as ErrorIcon,
    TrendingUp as TrendingIcon,
    Security as SecurityIcon,
    Analytics as AnalyticsIcon,
    AutoAwesome as AIIcon,
    Shield as ShieldIcon,
} from '@mui/icons-material';
import { renderVerificationBadge, calculateRiskScore } from '../utils/helpers.jsx';

const ExecutiveSummary = ({ factCheck }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    
    // Memoize expensive calculations
    const riskScore = useMemo(() => calculateRiskScore(factCheck), [factCheck]);

    // Memoize risk color calculation
    const riskColorValue = useMemo(() => {
        const [palette, shade] = riskScore.color.split('.');
        return theme.palette[palette]?.[shade] || theme.palette[palette]?.main || riskScore.color;
    }, [riskScore.color, theme]);

    // Memoize claim calculations
    const { totalClaims, verifiedClaims, disputedClaims } = useMemo(() => {
        const results = factCheck.verification_results || [];
        return {
            totalClaims: results.length,
            verifiedClaims: results.filter((r) => r.verification?.status === 'verified').length,
            disputedClaims: results.filter((r) => r.verification?.status === 'disputed' || r.issue).length,
        };
    }, [factCheck.verification_results]);

    const summaryMessage = useMemo(() => {
        if (factCheck.status === 'verified') {
            return 'Excellent! Your content has passed verification and is ready to publish.';
        } else if (factCheck.status === 'disputed' || factCheck.status === 'context_mismatch') {
            return 'We found some issues that need your attention. Please review the detailed findings below.';
        } else if (factCheck.status === 'no_claims' || factCheck.status === 'not_applicable') {
            return 'No factual claims detected in your content. You\'re good to publish!';
        }
        return 'Please review the verification report below before publishing your content.';
    }, [factCheck.status]);

    // Calculate circular progress for risk score

    return (
        <Card
            sx={{
                marginTop: 3,
                padding: { xs: 2.5, sm: 3, md: 4 },
                borderRadius: { xs: 3, md: 4 },
                background: isDark
                    ? `linear-gradient(145deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.default, 0.95)} 100%)`
                    : `linear-gradient(145deg, ${alpha('#fff', 0.95)} 0%, ${alpha(theme.palette.grey[50], 0.9)} 100%)`,
                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                boxShadow: isDark
                    ? `0 8px 32px ${alpha('#000', 0.3)}, inset 0 1px 0 ${alpha('#fff', 0.05)}`
                    : `0 8px 32px ${alpha(theme.palette.primary.main, 0.08)}, 0 2px 8px ${alpha('#000', 0.04)}`,
                // Reduced backdrop filter for better performance
                backdropFilter: 'blur(8px)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: factCheck.status === 'verified' || factCheck.status === 'no_claims' || factCheck.status === 'not_applicable'
                        ? `linear-gradient(90deg, ${theme.palette.success.main}, ${theme.palette.success.light})`
                        : factCheck.status === 'disputed' || factCheck.status === 'context_mismatch'
                            ? `linear-gradient(90deg, ${theme.palette.error.main}, ${theme.palette.warning.main})`
                            : `linear-gradient(90deg, ${theme.palette.warning.main}, ${theme.palette.info.main})`,
                },
            }}
        >
            {/* Header Section */}
            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
                spacing={2}
                sx={{ marginBottom: 3 }}
            >
                <Stack direction="row" alignItems="center" spacing={2}>
                    <Box
                        sx={{
                            background: isDark
                                ? `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.2)} 0%, ${alpha(theme.palette.secondary.main, 0.15)} 100%)`
                                : `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.15)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
                            borderRadius: 3,
                            padding: 1.5,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                        }}
                    >
                        <SecurityIcon sx={{ fontSize: 32, color: 'primary.main' }} />
                    </Box>
                    <Box>
                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: '1.25rem', md: '1.5rem' },
                                marginBottom: 0.5,
                                background: isDark
                                    ? `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${alpha(theme.palette.text.primary, 0.8)} 100%)`
                                    : `linear-gradient(135deg, ${theme.palette.grey[900]} 0%, ${theme.palette.grey[700]} 100%)`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            Executive Summary
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ maxWidth: '400px', lineHeight: 1.5 }}
                        >
                            {summaryMessage}
                        </Typography>
                    </Box>
                </Stack>
                <Box>
                    {renderVerificationBadge(factCheck.status, 'large')}
                </Box>
            </Stack>

            {/* Stats Grid */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                    gap: { xs: 2, md: 2.5 },
                    marginTop: 3,
                }}
            >
                {/* Risk Score Card */}
                <Card
                    sx={{
                        padding: { xs: 2.5, md: 3 },
                        background: isDark
                            ? `linear-gradient(145deg, ${alpha(theme.palette.background.paper, 0.8)} 0%, ${alpha(theme.palette.background.default, 0.6)} 100%)`
                            : `linear-gradient(145deg, #fff 0%, ${alpha(theme.palette.grey[50], 0.8)} 100%)`,
                        border: `1px solid ${alpha(riskColorValue, 0.3)}`,
                        borderRadius: 3,
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
                        },
                    }}
                >
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ marginBottom: 2 }}>
                        <ShieldIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                        <Typography
                            variant="caption"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: '1px',
                                color: 'text.secondary',
                                textTransform: 'uppercase',
                            }}
                        >
                            Risk Score
                        </Typography>
                    </Stack>

                    {/* Circular Progress */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box sx={{ position: 'relative', width: 80, height: 80 }}>
                            <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
                                {/* Background circle */}
                                <circle
                                    cx="40"
                                    cy="40"
                                    r="35"
                                    fill="none"
                                    stroke={alpha(theme.palette.divider, 0.3)}
                                    strokeWidth="8"
                                />
                                {/* Progress circle */}
                                <circle
                                    cx="40"
                                    cy="40"
                                    r="35"
                                    fill="none"
                                    stroke={riskColorValue}
                                    strokeWidth="8"
                                    strokeDasharray={2 * Math.PI * 35}
                                    strokeDashoffset={2 * Math.PI * 35 - (riskScore.score / 100) * 2 * Math.PI * 35}
                                    strokeLinecap="round"
                                    style={{
                                        transition: 'stroke-dashoffset 1s ease-out',
                                    }}
                                />
                            </svg>
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    textAlign: 'center',
                                }}
                            >
                                <Typography
                                    variant="h5"
                                    sx={{
                                        fontWeight: 800,
                                        color: riskColorValue,
                                        lineHeight: 1,
                                    }}
                                >
                                    {riskScore.score}
                                </Typography>
                            </Box>
                        </Box>
                        <Box>
                            <Typography
                                variant="body2"
                                sx={{
                                    fontWeight: 700,
                                    color: riskColorValue,
                                    marginBottom: 0.5,
                                }}
                            >
                                {riskScore.label}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                out of 100
                            </Typography>
                        </Box>
                    </Box>
                </Card>

                {/* Claims Analyzed Card */}
                <Card
                    sx={{
                        padding: { xs: 2.5, md: 3 },
                        background: isDark
                            ? `linear-gradient(145deg, ${alpha(theme.palette.background.paper, 0.8)} 0%, ${alpha(theme.palette.background.default, 0.6)} 100%)`
                            : `linear-gradient(145deg, #fff 0%, ${alpha(theme.palette.grey[50], 0.8)} 100%)`,
                        border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                        borderRadius: 3,
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: `0 12px 24px ${alpha(theme.palette.info.main, 0.15)}`,
                        },
                    }}
                >
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ marginBottom: 2 }}>
                        <AnalyticsIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                        <Typography
                            variant="caption"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: '1px',
                                color: 'text.secondary',
                                textTransform: 'uppercase',
                            }}
                        >
                            Claims Analyzed
                        </Typography>
                    </Stack>

                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 800,
                            color: 'info.main',
                            marginBottom: 1.5,
                            fontSize: { xs: '2rem', md: '2.5rem' },
                        }}
                    >
                        {totalClaims}
                    </Typography>

                    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                        <Chip
                            icon={<VerifiedIcon sx={{ fontSize: '16px !important' }} />}
                            label={`${verifiedClaims} Verified`}
                            size="small"
                            sx={{
                                bgcolor: alpha(theme.palette.success.main, 0.15),
                                color: 'success.main',
                                fontWeight: 600,
                                fontSize: '0.75rem',
                                border: `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
                                '& .MuiChip-icon': { color: 'success.main' },
                            }}
                        />
                        {disputedClaims > 0 && (
                            <Chip
                                icon={<ErrorIcon sx={{ fontSize: '16px !important' }} />}
                                label={`${disputedClaims} Flagged`}
                                size="small"
                                sx={{
                                    bgcolor: alpha(theme.palette.error.main, 0.15),
                                    color: 'error.main',
                                    fontWeight: 600,
                                    fontSize: '0.75rem',
                                    border: `1px solid ${alpha(theme.palette.error.main, 0.3)}`,
                                    '& .MuiChip-icon': { color: 'error.main' },
                                }}
                            />
                        )}
                    </Stack>
                </Card>

                {/* AI Corrections Card */}
                <Card
                    sx={{
                        padding: { xs: 2.5, md: 3 },
                        background: isDark
                            ? `linear-gradient(145deg, ${alpha(theme.palette.background.paper, 0.8)} 0%, ${alpha(theme.palette.background.default, 0.6)} 100%)`
                            : `linear-gradient(145deg, #fff 0%, ${alpha(theme.palette.grey[50], 0.8)} 100%)`,
                        border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                        borderRadius: 3,
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: `0 12px 24px ${alpha(theme.palette.warning.main, 0.15)}`,
                        },
                    }}
                >
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ marginBottom: 2 }}>
                        <AIIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                        <Typography
                            variant="caption"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: '1px',
                                color: 'text.secondary',
                                textTransform: 'uppercase',
                            }}
                        >
                            AI Corrections
                        </Typography>
                    </Stack>

                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 800,
                            color: factCheck.edit_suggestions?.length > 0 ? 'warning.main' : 'success.main',
                            marginBottom: 1.5,
                            fontSize: { xs: '2rem', md: '2.5rem' },
                        }}
                    >
                        {factCheck.edit_suggestions?.length || 0}
                    </Typography>

                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            padding: 1.5,
                            bgcolor: alpha(
                                factCheck.edit_suggestions?.length > 0
                                    ? theme.palette.warning.main
                                    : theme.palette.success.main,
                                0.1
                            ),
                            borderRadius: 2,
                        }}
                    >
                        {factCheck.edit_suggestions?.length > 0 ? (
                            <TrendingIcon sx={{ fontSize: 18, color: 'warning.main' }} />
                        ) : (
                            <VerifiedIcon sx={{ fontSize: 18, color: 'success.main' }} />
                        )}
                        <Typography
                            variant="caption"
                            sx={{
                                fontWeight: 600,
                                color: factCheck.edit_suggestions?.length > 0 ? 'warning.dark' : 'success.dark',
                            }}
                        >
                            {factCheck.edit_suggestions?.length > 0
                                ? 'AI has suggested improvements'
                                : 'No corrections needed'}
                        </Typography>
                    </Box>
                </Card>
            </Box>
        </Card>
    );
};

export default memo(ExecutiveSummary);