import { memo, useMemo } from 'react';
import { Box, Typography, Chip, Card, LinearProgress, Stack, useTheme, alpha } from '@mui/material';
import {
    Assignment as ReportIcon,
    Article as ArticleIcon,
    VideoLibrary as VideoIcon,
    Schedule as ScheduleIcon,
    Fingerprint as IdIcon,
    AutoAwesome as AIIcon,
} from '@mui/icons-material';
import { indeterminateProgress, glowPulse } from '../styles/animations';

const ReportHeader = ({ type, id, processing, progressStage, createdAt }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    const formatDate = (dateString) => {
        // ─── TIMEZONE CONVERSION ─── Parse UTC timestamp and convert to user's local timezone
        if (!dateString) return 'N/A';
        
        // Ensure UTC timestamp is properly parsed (handles 'Z' suffix)
        const normalizedTimestamp = dateString.endsWith('Z') 
            ? dateString 
            : dateString.includes('T') 
                ? `${dateString}Z` 
                : dateString;
        
        const date = new Date(normalizedTimestamp);
        if (isNaN(date.getTime())) return 'N/A';
        
        // Use undefined locale to auto-detect user's locale and timezone
        return date.toLocaleString(undefined, {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    // Memoize formatted date
    const formattedDate = useMemo(() => formatDate(createdAt), [createdAt]);

    return (
        <Card
            sx={{
                background: isDark
                    ? `linear-gradient(135deg, ${alpha(theme.palette.primary.dark, 0.95)} 0%, ${alpha(theme.palette.secondary.dark, 0.9)} 50%, ${alpha(theme.palette.primary.main, 0.85)} 100%)`
                    : `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 50%, ${theme.palette.primary.dark} 100%)`,
                padding: { xs: 3, sm: 3.5, md: 4 },
                borderRadius: { xs: 3, md: 4 },
                color: 'white',
                boxShadow: isDark
                    ? `0 20px 60px ${alpha(theme.palette.primary.main, 0.3)}, 0 8px 24px rgba(0, 0, 0, 0.4)`
                    : `0 20px 60px ${alpha(theme.palette.primary.main, 0.35)}, 0 8px 24px rgba(0, 0, 0, 0.15)`,
                border: '1px solid',
                borderColor: alpha('#fff', 0.1),
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '400px',
                    height: '400px',
                    background: `radial-gradient(circle, ${alpha('#fff', 0.15)} 0%, transparent 70%)`,
                    borderRadius: '50%',
                    transform: 'translate(30%, -30%)',
                    pointerEvents: 'none',
                },
                '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '300px',
                    height: '300px',
                    background: `radial-gradient(circle, ${alpha(theme.palette.secondary.light, 0.2)} 0%, transparent 70%)`,
                    borderRadius: '50%',
                    transform: 'translate(-30%, 30%)',
                    pointerEvents: 'none',
                },
            }}
        >
            {/* Static decorative elements (removed float animation) */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '20%',
                    right: '15%',
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: alpha('#fff', 0.05),
                    display: { xs: 'none', md: 'block' },
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    bottom: '25%',
                    right: '8%',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: alpha('#fff', 0.08),
                    display: { xs: 'none', md: 'block' },
                }}
            />

            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={{ xs: 2, sm: 3 }}
                sx={{ marginBottom: 3, position: 'relative', zIndex: 1 }}
            >
                <Box
                    sx={{
                        background: `linear-gradient(135deg, ${alpha('#fff', 0.25)} 0%, ${alpha('#fff', 0.1)} 100%)`,
                        // Reduced backdrop filter
                        backdropFilter: 'blur(6px)',
                        borderRadius: 3,
                        padding: { xs: 1.5, md: 2 },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${alpha('#fff', 0.2)}`,
                        boxShadow: `0 8px 32px ${alpha('#000', 0.1)}`,
                    }}
                >
                    <ReportIcon sx={{ fontSize: { xs: 32, md: 40 } }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ marginBottom: 1 }}>
                        <AIIcon sx={{ fontSize: 20, opacity: 0.9 }} />
                        <Typography
                            variant="overline"
                            sx={{
                                fontSize: { xs: '0.7rem', md: '0.75rem' },
                                letterSpacing: '2px',
                                opacity: 0.9,
                                fontWeight: 600,
                            }}
                        >
                            AI-POWERED ANALYSIS
                        </Typography>
                    </Stack>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' },
                            marginBottom: 0.5,
                            textShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            letterSpacing: '-0.5px',
                            lineHeight: 1.2,
                        }}
                    >
                        Fact-Check Report
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            opacity: 0.9,
                            fontSize: { xs: '0.875rem', md: '1rem' },
                            maxWidth: '500px',
                        }}
                    >
                        Comprehensive content verification powered by advanced AI analysis
                    </Typography>
                </Box>
            </Stack>

            {/* Info chips */}
            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: { xs: 1, md: 1.5 },
                    marginTop: 2,
                    paddingTop: 2.5,
                    borderTop: `1px solid ${alpha('#fff', 0.15)}`,
                    position: 'relative',
                    zIndex: 1,
                }}
            >
                <Chip
                    icon={type === 'post' ? <ArticleIcon /> : <VideoIcon />}
                    label={type === 'post' ? 'Image Post' : 'Video Reel'}
                    sx={{
                        background: `linear-gradient(135deg, ${alpha('#fff', 0.2)} 0%, ${alpha('#fff', 0.1)} 100%)`,
                        // Reduced backdrop filter
                        backdropFilter: 'blur(6px)',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '0.8125rem',
                        padding: '4px 8px',
                        height: 36,
                        border: `1px solid ${alpha('#fff', 0.2)}`,
                        '& .MuiChip-icon': { color: 'white' },
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            background: alpha('#fff', 0.25),
                            transform: 'translateY(-2px)',
                        },
                    }}
                />
                <Chip
                    icon={<IdIcon />}
                    label={`#${id.substring(0, 8).toUpperCase()}`}
                    sx={{
                        background: `linear-gradient(135deg, ${alpha('#fff', 0.2)} 0%, ${alpha('#fff', 0.1)} 100%)`,
                        // Reduced backdrop filter
                        backdropFilter: 'blur(6px)',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '0.8125rem',
                        padding: '4px 8px',
                        height: 36,
                        fontFamily: 'monospace',
                        border: `1px solid ${alpha('#fff', 0.2)}`,
                        '& .MuiChip-icon': { color: 'white' },
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            background: alpha('#fff', 0.25),
                            transform: 'translateY(-2px)',
                        },
                    }}
                />
                <Chip
                    icon={<ScheduleIcon />}
                    label={formattedDate}
                    sx={{
                        background: `linear-gradient(135deg, ${alpha('#fff', 0.2)} 0%, ${alpha('#fff', 0.1)} 100%)`,
                        // Reduced backdrop filter
                        backdropFilter: 'blur(6px)',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '0.8125rem',
                        padding: '4px 8px',
                        height: 36,
                        border: `1px solid ${alpha('#fff', 0.2)}`,
                        '& .MuiChip-icon': { color: 'white' },
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            background: alpha('#fff', 0.25),
                            transform: 'translateY(-2px)',
                        },
                    }}
                />
            </Box>

            {/* Processing state */}
            {processing && (
                <Box
                    sx={{
                        marginTop: 3,
                        padding: 2.5,
                        background: alpha('#fff', 0.1),
                        // Reduced backdrop filter
                        backdropFilter: 'blur(6px)',
                        borderRadius: 2,
                        border: `1px solid ${alpha('#fff', 0.15)}`,
                        position: 'relative',
                        zIndex: 1,
                    }}
                >
                    <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: 2 }}>
                        <Box
                            sx={{
                                width: 10,
                                height: 10,
                                borderRadius: '50%',
                                bgcolor: '#4CAF50',
                                animation: `${glowPulse} 1.5s ease-in-out infinite`,
                                boxShadow: '0 0 10px #4CAF50',
                            }}
                        />
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 600,
                                fontSize: '0.9375rem',
                            }}
                        >
                            {progressStage}
                        </Typography>
                    </Stack>
                    <LinearProgress
                        sx={{
                            height: 10,
                            borderRadius: 5,
                            bgcolor: alpha('#fff', 0.15),
                            overflow: 'hidden',
                            '& .MuiLinearProgress-bar': {
                                background: `linear-gradient(90deg, ${alpha('#fff', 0.9)} 0%, ${alpha('#fff', 0.6)} 50%, ${alpha('#fff', 0.9)} 100%)`,
                                backgroundSize: '200% 100%',
                                borderRadius: 5,
                                animation: `${indeterminateProgress} 1.5s infinite ease-in-out`,
                            },
                        }}
                    />
                </Box>
            )}
        </Card>
    );
};

export default memo(ReportHeader);