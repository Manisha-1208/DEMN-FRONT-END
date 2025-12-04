import { memo, useState, useCallback } from 'react';
import { Box, Typography, Card, Stack, Link, useTheme, alpha, Chip, Collapse, IconButton } from '@mui/material';
import {
    CheckCircle as VerifiedIcon,
    Cancel as DisputedIcon,
    Help as UnverifiedIcon,
    Warning as WarningIcon,
    Search as SearchIcon,
    Link as LinkIcon,
    ExpandMore as ExpandMoreIcon,
    KeyboardArrowUp as CollapseIcon,
    GppBad as RiskIcon,
    Psychology as AIIcon,
} from '@mui/icons-material';
import { renderVerificationBadge, TruncatedText } from '../utils/helpers.jsx';

// Memoize status config to avoid recreation
const STATUS_CONFIG = {
    verified: {
        gradient: (isDark, theme) => `linear-gradient(135deg, ${alpha(theme.palette.success.main, isDark ? 0.15 : 0.1)} 0%, ${alpha(theme.palette.success.light, isDark ? 0.08 : 0.05)} 100%)`,
        border: (theme) => theme.palette.success.main,
        icon: VerifiedIcon,
        color: 'success.main',
        label: 'Verified',
    },
    disputed: {
        gradient: (isDark, theme) => `linear-gradient(135deg, ${alpha(theme.palette.error.main, isDark ? 0.15 : 0.1)} 0%, ${alpha(theme.palette.error.light, isDark ? 0.08 : 0.05)} 100%)`,
        border: (theme) => theme.palette.error.main,
        icon: DisputedIcon,
        color: 'error.main',
        label: 'Disputed',
    },
    unverified: {
        gradient: (isDark, theme) => `linear-gradient(135deg, ${alpha(theme.palette.warning.main, isDark ? 0.15 : 0.1)} 0%, ${alpha(theme.palette.warning.light, isDark ? 0.08 : 0.05)} 100%)`,
        border: (theme) => theme.palette.warning.main,
        icon: UnverifiedIcon,
        color: 'warning.main',
        label: 'Unverified',
    },
};

const VerificationReport = ({ verificationResults, showInModal }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const [expandedCards, setExpandedCards] = useState({});

    const toggleCard = useCallback((index) => {
        setExpandedCards(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    }, []);

    return (
        <Card
            sx={{
                background: isDark
                    ? `linear-gradient(145deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.default, 0.95)} 100%)`
                    : `linear-gradient(145deg, #fff 0%, ${alpha(theme.palette.grey[50], 0.9)} 100%)`,
                padding: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: { xs: 3, md: 4 },
                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                boxShadow: isDark
                    ? `0 8px 32px ${alpha('#000', 0.3)}`
                    : `0 8px 32px ${alpha(theme.palette.primary.main, 0.08)}`,
                // Reduced backdrop filter for better performance
                backdropFilter: 'blur(8px)',
            }}
        >
            {/* Header */}
            <Stack direction="row" alignItems="center" spacing={2} sx={{ marginBottom: 3 }}>
                <Box
                    sx={{
                        background: `linear-gradient(135deg, ${alpha(theme.palette.info.main, 0.15)} 0%, ${alpha(theme.palette.primary.main, 0.1)} 100%)`,
                        borderRadius: 3,
                        padding: 1.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                    }}
                >
                    <SearchIcon sx={{ fontSize: 28, color: 'info.main' }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Typography
                        variant="h6"
                        sx={{
                            fontSize: { xs: '1.125rem', md: '1.25rem' },
                            fontWeight: 800,
                            marginBottom: 0.5,
                        }}
                    >
                        Detailed Verification Report
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        AI analysis of {verificationResults.length} factual claim{verificationResults.length !== 1 ? 's' : ''} in your content
                    </Typography>
                </Box>
                <Chip
                    label={`${verificationResults.length} Claims`}
                    size="small"
                    sx={{
                        bgcolor: alpha(theme.palette.info.main, 0.1),
                        color: 'info.main',
                        fontWeight: 700,
                        border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                    }}
                />
            </Stack>

            {/* Claims List */}
            <Stack spacing={2.5}>
                {verificationResults.map((result, index) => {
                    const isContextMismatch = result.issue && !result.verification;
                    const isExpanded = expandedCards[index] !== false; // Default to expanded

                    if (isContextMismatch) {
                        // Context Mismatch Card
                        return (
                            <Card
                                key={index}
                                sx={{
                                    borderRadius: 3,
                                    overflow: 'hidden',
                                    border: `2px solid ${alpha(result.severity === 'high' ? theme.palette.error.main : theme.palette.warning.main, 0.5)}`,
                                    boxShadow: `0 4px 20px ${alpha(result.severity === 'high' ? theme.palette.error.main : theme.palette.warning.main, 0.15)}`,
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: `0 8px 30px ${alpha(result.severity === 'high' ? theme.palette.error.main : theme.palette.warning.main, 0.25)}`,
                                        transform: 'translateY(-2px)',
                                    },
                                }}
                            >
                                {/* Header */}
                                <Box
                                    onClick={() => toggleCard(index)}
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: { xs: 2, md: 2.5 },
                                        cursor: 'pointer',
                                        background: result.severity === 'high'
                                            ? `linear-gradient(135deg, ${alpha(theme.palette.error.main, isDark ? 0.2 : 0.12)} 0%, ${alpha(theme.palette.error.light, isDark ? 0.1 : 0.05)} 100%)`
                                            : `linear-gradient(135deg, ${alpha(theme.palette.warning.main, isDark ? 0.2 : 0.12)} 0%, ${alpha(theme.palette.warning.light, isDark ? 0.1 : 0.05)} 100%)`,
                                        borderBottom: isExpanded ? `1px solid ${alpha(result.severity === 'high' ? theme.palette.error.main : theme.palette.warning.main, 0.2)}` : 'none',
                                    }}
                                >
                                    <Stack direction="row" alignItems="center" spacing={1.5}>
                                        <Box
                                            sx={{
                                                bgcolor: alpha(result.severity === 'high' ? theme.palette.error.main : theme.palette.warning.main, 0.15),
                                                borderRadius: 2,
                                                padding: 1,
                                                display: 'flex',
                                            }}
                                        >
                                            <RiskIcon
                                                sx={{
                                                    fontSize: 22,
                                                    color: result.severity === 'high' ? 'error.main' : 'warning.main',
                                                }}
                                            />
                                        </Box>
                                        <Box>
                                            <Typography
                                                sx={{
                                                    fontWeight: 700,
                                                    fontSize: '0.9375rem',
                                                    color: result.severity === 'high' ? 'error.main' : 'warning.dark',
                                                }}
                                            >
                                                {result.issue}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {result.mismatch_type || 'Content-Caption Mismatch'}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        {renderVerificationBadge('flagged')}
                                        <IconButton size="small">
                                            {isExpanded ? <CollapseIcon /> : <ExpandMoreIcon />}
                                        </IconButton>
                                    </Stack>
                                </Box>

                                {/* Body */}
                                <Collapse in={isExpanded}>
                                    <Box sx={{ padding: { xs: 2, md: 2.5 } }}>
                                        <Stack spacing={2.5}>
                                            {/* Risk Level */}
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 2,
                                                    padding: 2,
                                                    bgcolor: alpha(result.severity === 'high' ? theme.palette.error.main : theme.palette.warning.main, 0.08),
                                                    borderRadius: 2,
                                                    border: `1px solid ${alpha(result.severity === 'high' ? theme.palette.error.main : theme.palette.warning.main, 0.15)}`,
                                                }}
                                            >
                                                <WarningIcon
                                                    sx={{
                                                        fontSize: 32,
                                                        color: result.severity === 'high' ? 'error.main' : 'warning.main',
                                                    }}
                                                />
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                                        RISK LEVEL
                                                    </Typography>
                                                    <Typography
                                                        variant="h6"
                                                        sx={{
                                                            fontWeight: 800,
                                                            color: result.severity === 'high' ? 'error.main' : 'warning.main',
                                                        }}
                                                    >
                                                        {result.severity?.toUpperCase() || 'HIGH'} RISK
                                                    </Typography>
                                                </Box>
                                            </Box>

                                            {/* Explanation */}
                                            <Box>
                                                <Typography
                                                    variant="caption"
                                                    sx={{ fontWeight: 700, color: 'text.secondary', marginBottom: 1, display: 'block' }}
                                                >
                                                    EXPLANATION
                                                </Typography>
                                                <Box
                                                    sx={{
                                                        padding: 2,
                                                        bgcolor: isDark ? alpha('#000', 0.2) : alpha(theme.palette.grey[100], 0.5),
                                                        borderRadius: 2,
                                                        borderLeft: `4px solid ${result.severity === 'high' ? theme.palette.error.main : theme.palette.warning.main}`,
                                                    }}
                                                >
                                                    <TruncatedText
                                                        text={result.explanation || "Caption doesn't match the actual content in the media."}
                                                        maxLength={200}
                                                        title="Explanation"
                                                        showInModal={showInModal}
                                                    />
                                                </Box>
                                            </Box>

                                            {/* AI Confidence */}
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 1,
                                                    padding: 1.5,
                                                    bgcolor: alpha(theme.palette.info.main, 0.08),
                                                    borderRadius: 2,
                                                }}
                                            >
                                                <AIIcon sx={{ fontSize: 18, color: 'info.main' }} />
                                                <Typography variant="caption" sx={{ fontWeight: 600, color: 'info.main' }}>
                                                    AI Confidence: {result.confidence || 'High'}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Box>
                                </Collapse>
                            </Card>
                        );
                    } else {
                        // Regular Claim Verification Card
                        const status = result.verification?.status || 'unverified';
                        const config = STATUS_CONFIG[status] || STATUS_CONFIG.unverified;
                        const IconComponent = config.icon;
                        // Memoize gradient calculation
                        const gradient = config.gradient(isDark, theme);
                        const borderColor = config.border(theme);

                        return (
                            <Card
                                key={index}
                                sx={{
                                    borderRadius: 3,
                                    overflow: 'hidden',
                                    border: `2px solid ${alpha(borderColor, 0.4)}`,
                                    boxShadow: `0 4px 20px ${alpha(borderColor, 0.1)}`,
                                    // Use transform for better performance
                                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                    willChange: 'transform',
                                    '&:hover': {
                                        boxShadow: `0 8px 30px ${alpha(borderColor, 0.2)}`,
                                        transform: 'translateY(-2px)',
                                    },
                                }}
                            >
                                {/* Header */}
                                <Box
                                    onClick={() => toggleCard(index)}
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: { xs: 2, md: 2.5 },
                                        cursor: 'pointer',
                                        background: gradient,
                                        borderBottom: isExpanded ? `1px solid ${alpha(borderColor, 0.2)}` : 'none',
                                    }}
                                >
                                    <Stack direction="row" alignItems="center" spacing={1.5}>
                                        <Box
                                            sx={{
                                                bgcolor: alpha(borderColor, 0.15),
                                                borderRadius: 2,
                                                padding: 1,
                                                display: 'flex',
                                            }}
                                        >
                                            <IconComponent sx={{ fontSize: 22, color: config.color }} />
                                        </Box>
                                        <Box>
                                            <Typography sx={{ fontWeight: 700, fontSize: '0.9375rem' }}>
                                                Claim #{index + 1}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {config.label} by AI analysis
                                            </Typography>
                                        </Box>
                                    </Stack>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        {renderVerificationBadge(status)}
                                        <IconButton size="small">
                                            {isExpanded ? <CollapseIcon /> : <ExpandMoreIcon />}
                                        </IconButton>
                                    </Stack>
                                </Box>

                                {/* Body */}
                                <Collapse in={isExpanded}>
                                    <Box sx={{ padding: { xs: 2, md: 2.5 } }}>
                                        <Stack spacing={2.5}>
                                            {/* Your Claim */}
                                            <Box>
                                                <Typography
                                                    variant="caption"
                                                    sx={{ fontWeight: 700, color: 'text.secondary', marginBottom: 1, display: 'block' }}
                                                >
                                                    YOUR CLAIM
                                                </Typography>
                                                <Box
                                                    sx={{
                                                        padding: 2,
                                                        bgcolor: isDark ? alpha('#000', 0.2) : alpha(theme.palette.grey[100], 0.5),
                                                        borderRadius: 2,
                                                        borderLeft: `4px solid ${theme.palette.primary.main}`,
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            fontStyle: 'italic',
                                                            fontWeight: 500,
                                                            fontSize: '0.9375rem',
                                                            lineHeight: 1.6,
                                                        }}
                                                    >
                                                        &quot;{result.claim?.claim || 'N/A'}&quot;
                                                    </Typography>
                                                </Box>
                                            </Box>

                                            {/* AI Findings */}
                                            <Box>
                                                <Typography
                                                    variant="caption"
                                                    sx={{ fontWeight: 700, color: 'text.secondary', marginBottom: 1, display: 'block' }}
                                                >
                                                    AI FINDINGS
                                                </Typography>
                                                <Box
                                                    sx={{
                                                        padding: 2,
                                                        bgcolor: alpha(borderColor, 0.05),
                                                        borderRadius: 2,
                                                        border: `1px solid ${alpha(borderColor, 0.15)}`,
                                                    }}
                                                >
                                                    <TruncatedText
                                                        text={result.verification?.verified_info || 'N/A'}
                                                        maxLength={200}
                                                        title="AI Findings"
                                                        showInModal={showInModal}
                                                    />
                                                </Box>
                                            </Box>

                                            {/* Detailed Explanation */}
                                            <Box>
                                                <Typography
                                                    variant="caption"
                                                    sx={{ fontWeight: 700, color: 'text.secondary', marginBottom: 1, display: 'block' }}
                                                >
                                                    DETAILED EXPLANATION
                                                </Typography>
                                                <Box
                                                    sx={{
                                                        padding: 2,
                                                        bgcolor: isDark ? alpha('#000', 0.15) : alpha(theme.palette.grey[50], 0.8),
                                                        borderRadius: 2,
                                                    }}
                                                >
                                                    <TruncatedText
                                                        text={result.verification?.explanation || 'N/A'}
                                                        maxLength={200}
                                                        title="Explanation"
                                                        showInModal={showInModal}
                                                    />
                                                </Box>
                                            </Box>

                                            {/* Sources */}
                                            {result.verification?.sources && result.verification.sources.length > 0 && (
                                                <Box
                                                    sx={{
                                                        padding: 2,
                                                        bgcolor: alpha(theme.palette.info.main, 0.05),
                                                        borderRadius: 2,
                                                        border: `1px solid ${alpha(theme.palette.info.main, 0.15)}`,
                                                    }}
                                                >
                                                    <Stack direction="row" alignItems="center" spacing={1} sx={{ marginBottom: 1.5 }}>
                                                        <LinkIcon sx={{ fontSize: 18, color: 'info.main' }} />
                                                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'info.main' }}>
                                                            SOURCES ({result.verification.sources.length})
                                                        </Typography>
                                                    </Stack>
                                                    <Stack spacing={1}>
                                                        {result.verification.sources.map((source, idx) => (
                                                            source.url ? (
                                                                // Valid URL - render as clickable link
                                                                <Link
                                                                    key={idx}
                                                                    href={source.url}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    sx={{
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        gap: 1,
                                                                        flexWrap: 'wrap',
                                                                        textDecoration: 'none',
                                                                        color: 'primary.main',
                                                                        fontSize: '0.875rem',
                                                                        fontWeight: 600,
                                                                        padding: 1,
                                                                        borderRadius: 1,
                                                                        transition: 'all 0.2s ease',
                                                                        wordBreak: 'break-word',
                                                                        overflowWrap: 'anywhere',
                                                                        '&:hover': {
                                                                            bgcolor: alpha(theme.palette.primary.main, 0.08),
                                                                            textDecoration: 'underline',
                                                                        },
                                                                    }}
                                                                >
                                                                    <Box
                                                                        sx={{
                                                                            width: 6,
                                                                            height: 6,
                                                                            borderRadius: '50%',
                                                                            bgcolor: 'primary.main',
                                                                        }}
                                                                    />
                                                                    {source.name}
                                                                    {source.domain && (
                                                                        <Typography
                                                                            component="span"
                                                                            sx={{
                                                                                fontSize: '0.75rem',
                                                                                color: 'text.secondary',
                                                                                ml: 0.5,
                                                                                wordBreak: 'break-word',
                                                                                overflowWrap: 'anywhere',
                                                                            }}
                                                                        >
                                                                            ({source.domain})
                                                                        </Typography>
                                                                    )}
                                                                </Link>
                                                            ) : (
                                                                // No valid URL - render as text only
                                                                <Box
                                                                    key={idx}
                                                                    sx={{
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        gap: 1,
                                                                        flexWrap: 'wrap',
                                                                        color: 'text.secondary',
                                                                        fontSize: '0.875rem',
                                                                        fontWeight: 500,
                                                                        padding: 1,
                                                                        borderRadius: 1,
                                                                        bgcolor: alpha(theme.palette.grey[500], 0.08),
                                                                        wordBreak: 'break-word',
                                                                        overflowWrap: 'anywhere',
                                                                    }}
                                                                >
                                                                    <Box
                                                                        sx={{
                                                                            width: 6,
                                                                            height: 6,
                                                                            borderRadius: '50%',
                                                                            bgcolor: 'text.disabled',
                                                                        }}
                                                                    />
                                                                    {source.fallback_text || source.name}
                                                                    {!source.fallback_text && source.domain && (
                                                                        <Typography
                                                                            component="span"
                                                                            sx={{
                                                                                fontSize: '0.75rem',
                                                                                color: 'text.disabled',
                                                                                ml: 0.5,
                                                                                wordBreak: 'break-word',
                                                                                overflowWrap: 'anywhere',
                                                                            }}
                                                                        >
                                                                            ({source.domain})
                                                                        </Typography>
                                                                    )}
                                                                </Box>
                                                            )
                                                        ))}
                                                    </Stack>
                                                </Box>
                                            )}
                                        </Stack>
                                    </Box>
                                </Collapse>
                            </Card>
                        );
                    }
                })}
            </Stack>
        </Card>
    );
};

export default memo(VerificationReport);