import { memo } from 'react';
import { Box, Typography, Card, Stack, useTheme, alpha, Chip } from '@mui/material';
import {
    Cancel as BeforeIcon,
    CheckCircle as AfterIcon,
    AutoAwesome as AIIcon,
    ArrowForward as ArrowIcon,
    Lightbulb as TipIcon,
    CompareArrows as CompareIcon,
} from '@mui/icons-material';

const EditSuggestions = ({ editSuggestions }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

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
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(90deg, ${theme.palette.info.main}, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                },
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
                    <AIIcon sx={{ fontSize: 28, color: 'info.main' }} />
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
                        AI-Powered Corrections
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Smart suggestions to improve accuracy
                    </Typography>
                </Box>
                <Chip
                    icon={<CompareIcon sx={{ fontSize: '16px !important' }} />}
                    label={`${editSuggestions.length} Fix${editSuggestions.length !== 1 ? 'es' : ''}`}
                    size="small"
                    sx={{
                        bgcolor: alpha(theme.palette.info.main, 0.1),
                        color: 'info.main',
                        fontWeight: 700,
                        border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                        '& .MuiChip-icon': { color: 'info.main' },
                    }}
                />
            </Stack>

            {/* Suggestions List */}
            <Stack spacing={2.5}>
                {editSuggestions.map((suggestion, index) => (
                    <Card
                        key={index}
                        sx={{
                            borderRadius: 3,
                            overflow: 'hidden',
                            border: `1px solid ${alpha(theme.palette.divider, 0.15)}`,
                            boxShadow: `0 4px 16px ${alpha('#000', isDark ? 0.2 : 0.06)}`,
                            // Optimized transitions
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                            willChange: 'transform',
                            '&:hover': {
                                boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
                                transform: 'translateY(-2px)',
                            },
                        }}
                    >
                        {/* Suggestion number badge */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '12px 16px',
                                bgcolor: isDark ? alpha(theme.palette.primary.main, 0.08) : alpha(theme.palette.primary.main, 0.04),
                                borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                            }}
                        >
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <Box
                                    sx={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: '50%',
                                        bgcolor: 'primary.main',
                                        color: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 700,
                                        fontSize: '0.8125rem',
                                    }}
                                >
                                    {index + 1}
                                </Box>
                                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                                    Correction Suggestion
                                </Typography>
                            </Stack>
                            <AIIcon sx={{ fontSize: 18, color: 'primary.main', opacity: 0.7 }} />
                        </Box>

                        {/* Before Section */}
                        <Box
                            sx={{
                                padding: { xs: 2, md: 2.5 },
                                background: isDark
                                    ? alpha(theme.palette.error.main, 0.08)
                                    : alpha(theme.palette.error.main, 0.04),
                                position: 'relative',
                            }}
                        >
                            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: 1.5 }}>
                                <Box
                                    sx={{
                                        bgcolor: alpha(theme.palette.error.main, 0.15),
                                        borderRadius: 1.5,
                                        padding: 0.75,
                                        display: 'flex',
                                    }}
                                >
                                    <BeforeIcon sx={{ color: 'error.main', fontSize: 18 }} />
                                </Box>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        fontWeight: 700,
                                        letterSpacing: '1px',
                                        color: 'error.main',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    Original (Incorrect)
                                </Typography>
                            </Stack>
                            <Typography
                                sx={{
                                    fontSize: '0.9375rem',
                                    lineHeight: 1.7,
                                    color: isDark ? alpha(theme.palette.error.light, 0.9) : 'error.dark',
                                    textDecoration: 'line-through',
                                    textDecorationColor: alpha(theme.palette.error.main, 0.5),
                                    fontStyle: 'italic',
                                    padding: 2,
                                    bgcolor: isDark ? alpha('#000', 0.2) : alpha('#fff', 0.6),
                                    borderRadius: 2,
                                    border: `1px dashed ${alpha(theme.palette.error.main, 0.3)}`,
                                }}
                            >
                                &quot;{suggestion.claim}&quot;
                            </Typography>
                        </Box>

                        {/* Arrow Divider */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: 1,
                                bgcolor: isDark ? alpha('#000', 0.2) : alpha(theme.palette.grey[100], 0.5),
                            }}
                        >
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: 36,
                                    height: 36,
                                    borderRadius: '50%',
                                    bgcolor: 'primary.main',
                                    color: 'white',
                                    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.4)}`,
                                }}
                            >
                                <ArrowIcon sx={{ fontSize: 20, transform: 'rotate(90deg)' }} />
                            </Box>
                        </Box>

                        {/* After Section */}
                        <Box
                            sx={{
                                padding: { xs: 2, md: 2.5 },
                                background: isDark
                                    ? alpha(theme.palette.success.main, 0.08)
                                    : alpha(theme.palette.success.main, 0.04),
                            }}
                        >
                            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: 1.5 }}>
                                <Box
                                    sx={{
                                        bgcolor: alpha(theme.palette.success.main, 0.15),
                                        borderRadius: 1.5,
                                        padding: 0.75,
                                        display: 'flex',
                                    }}
                                >
                                    <AfterIcon sx={{ color: 'success.main', fontSize: 18 }} />
                                </Box>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        fontWeight: 700,
                                        letterSpacing: '1px',
                                        color: 'success.main',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    AI Corrected (Accurate)
                                </Typography>
                            </Stack>
                            <Typography
                                sx={{
                                    fontSize: '0.9375rem',
                                    lineHeight: 1.7,
                                    color: isDark ? alpha(theme.palette.success.light, 0.95) : 'success.dark',
                                    fontWeight: 600,
                                    padding: 2,
                                    bgcolor: isDark ? alpha(theme.palette.success.main, 0.1) : alpha(theme.palette.success.main, 0.08),
                                    borderRadius: 2,
                                    border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                                }}
                            >
                                &quot;{suggestion.correction}&quot;
                            </Typography>
                        </Box>
                    </Card>
                ))}
            </Stack>

            {/* Pro Tip */}
            <Box
                sx={{
                    marginTop: 3,
                    padding: 2,
                    background: `linear-gradient(135deg, ${alpha(theme.palette.info.main, isDark ? 0.12 : 0.08)} 0%, ${alpha(theme.palette.primary.main, isDark ? 0.08 : 0.04)} 100%)`,
                    borderRadius: 2.5,
                    border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 1.5,
                }}
            >
                <TipIcon sx={{ color: 'info.main', fontSize: 22, marginTop: 0.25 }} />
                <Box>
                    <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700, color: 'info.main', marginBottom: 0.5 }}
                    >
                        Pro Tip
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                        You can automatically apply these AI corrections when publishing to ensure your content
                        is verified and accurate. This helps build trust with your audience!
                    </Typography>
                </Box>
            </Box>
        </Card>
    );
};

export default memo(EditSuggestions);