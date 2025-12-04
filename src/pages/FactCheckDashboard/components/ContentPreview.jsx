import { memo, useState, useMemo, useCallback } from 'react';
import { Box, Typography, Card, Stack, Chip, useTheme, alpha, IconButton, Tooltip } from '@mui/material';
import {
    Image as ImageIcon,
    Videocam as VideoIcon,
    TextSnippet as TextIcon,
    Fullscreen as FullscreenIcon,
    FormatQuote as QuoteIcon,
} from '@mui/icons-material';
import { BACKEND_URL } from '../../../services/api';
import { TruncatedText } from '../utils/helpers.jsx';

const ContentPreview = ({ type, content, factCheck, showInModal }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const [imageLoaded, setImageLoaded] = useState(false);

    // Memoize computed values
    const hasMedia = useMemo(() => 
        (type === 'post' && content?.image_url) || (type === 'reel' && content?.video_url),
        [type, content?.image_url, content?.video_url]
    );
    const hasCaption = useMemo(() => !!content?.caption, [content?.caption]);
    const hasExtractedText = useMemo(() => !!factCheck?.extracted_text, [factCheck?.extracted_text]);

    const handleImageLoad = useCallback(() => {
        setImageLoaded(true);
    }, []);

    const handleFullscreen = useCallback(() => {
        const mediaUrl = type === 'post'
            ? `${BACKEND_URL}${content.image_url}`
            : `${BACKEND_URL}${content.video_url}`;
        window.open(mediaUrl, '_blank');
    }, [type, content?.image_url, content?.video_url]);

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
                    ? `0 8px 32px ${alpha('#000', 0.3)}, inset 0 1px 0 ${alpha('#fff', 0.05)}`
                    : `0 8px 32px ${alpha(theme.palette.primary.main, 0.08)}, 0 2px 8px ${alpha('#000', 0.04)}`,
                position: { md: 'sticky' },
                top: { md: '24px' },
                // Reduced backdrop filter and optimized transitions
                backdropFilter: { md: 'blur(8px)' },
                transition: 'box-shadow 0.2s ease',
                willChange: 'box-shadow',
                '&:hover': {
                    boxShadow: isDark
                        ? `0 12px 40px ${alpha('#000', 0.4)}`
                        : `0 12px 40px ${alpha(theme.palette.primary.main, 0.12)}`,
                },
            }}
        >
            {/* Header */}
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ marginBottom: 2.5 }}
            >
                <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box
                        sx={{
                            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.15)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
                            borderRadius: 2,
                            padding: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                        }}
                    >
                        {type === 'post' ? (
                            <ImageIcon sx={{ fontSize: 22, color: 'primary.main' }} />
                        ) : (
                            <VideoIcon sx={{ fontSize: 22, color: 'primary.main' }} />
                        )}
                    </Box>
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontSize: { xs: '1rem', md: '1.125rem' },
                                fontWeight: 700,
                                lineHeight: 1.3,
                            }}
                        >
                            Your Content
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Preview of uploaded {type}
                        </Typography>
                    </Box>
                </Stack>
                <Chip
                    label={type === 'post' ? 'Image' : 'Video'}
                    size="small"
                    sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: 'primary.main',
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                    }}
                />
            </Stack>

            {/* Media Preview */}
            {hasMedia && (
                <Box
                    sx={{
                        position: 'relative',
                        borderRadius: 3,
                        overflow: 'hidden',
                        marginBottom: (hasCaption || hasExtractedText) ? 2.5 : 0,
                        bgcolor: isDark ? alpha('#000', 0.3) : alpha(theme.palette.grey[100], 0.5),
                        border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            inset: 0,
                            background: `linear-gradient(180deg, transparent 60%, ${alpha('#000', 0.3)} 100%)`,
                            zIndex: 1,
                            pointerEvents: 'none',
                            opacity: 0.5,
                        },
                    }}
                >
                    {type === 'post' && content?.image_url && (
                        <>
                            <Box
                                component="img"
                                src={`${BACKEND_URL}${content.image_url}`}
                                alt="Post content"
                                onLoad={handleImageLoad}
                                loading="lazy"
                                decoding="async"
                                sx={{
                                    width: '100%',
                                    height: 'auto',
                                    maxHeight: '400px',
                                    objectFit: 'cover',
                                    display: 'block',
                                    transition: 'opacity 0.3s ease',
                                    opacity: imageLoaded ? 1 : 0,
                                    willChange: 'opacity',
                                }}
                            />
                            {!imageLoaded && (
                                <Box
                                    sx={{
                                        width: '100%',
                                        height: '300px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        bgcolor: alpha(theme.palette.primary.main, 0.05),
                                    }}
                                >
                                    <ImageIcon sx={{ fontSize: 48, color: 'text.disabled' }} />
                                </Box>
                            )}
                        </>
                    )}

                    {type === 'reel' && content?.video_url && (
                        <Box
                            component="video"
                            src={`${BACKEND_URL}${content.video_url}`}
                            controls
                            sx={{
                                width: '100%',
                                height: 'auto',
                                maxHeight: '400px',
                                display: 'block',
                                bgcolor: '#000',
                            }}
                        />
                    )}

                    {/* Fullscreen button */}
                    <Tooltip title="View full size">
                        <IconButton
                            size="small"
                            onClick={handleFullscreen}
                            sx={{
                                position: 'absolute',
                                top: 8,
                                right: 8,
                                zIndex: 2,
                                bgcolor: alpha('#000', 0.5),
                                backdropFilter: 'blur(10px)',
                                color: 'white',
                                '&:hover': {
                                    bgcolor: alpha('#000', 0.7),
                                },
                            }}
                        >
                            <FullscreenIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                    </Tooltip>
                </Box>
            )}

            {/* Caption Section */}
            {hasCaption && (
                <Box
                    sx={{
                        padding: 2,
                        background: isDark
                            ? alpha(theme.palette.primary.main, 0.05)
                            : alpha(theme.palette.primary.main, 0.03),
                        borderRadius: 2.5,
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                        marginBottom: hasExtractedText ? 2 : 0,
                    }}
                >
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ marginBottom: 1.5 }}>
                        <QuoteIcon sx={{ fontSize: 18, color: 'primary.main', opacity: 0.7 }} />
                        <Typography
                            variant="caption"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: '1px',
                                color: 'text.secondary',
                                textTransform: 'uppercase',
                            }}
                        >
                            Caption
                        </Typography>
                    </Stack>
                    <Typography
                        sx={{
                            fontSize: '0.9375rem',
                            lineHeight: 1.7,
                            color: 'text.primary',
                            whiteSpace: 'pre-wrap',
                            fontStyle: 'italic',
                        }}
                    >
                        &quot;{content.caption}&quot;
                    </Typography>
                </Box>
            )}

            {/* Extracted Text Section */}
            {hasExtractedText && (
                <Box
                    sx={{
                        padding: 2,
                        background: isDark
                            ? alpha(theme.palette.info.main, 0.08)
                            : alpha(theme.palette.info.main, 0.05),
                        borderRadius: 2.5,
                        border: `1px solid ${alpha(theme.palette.info.main, 0.15)}`,
                    }}
                >
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ marginBottom: 1.5 }}>
                        <TextIcon sx={{ fontSize: 18, color: 'info.main' }} />
                        <Typography
                            variant="caption"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: '1px',
                                color: 'text.secondary',
                                textTransform: 'uppercase',
                            }}
                        >
                            Extracted Text (OCR)
                        </Typography>
                    </Stack>
                    <Box
                        sx={{
                            fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                            fontSize: '0.8125rem',
                            lineHeight: 1.7,
                            padding: 1.5,
                            bgcolor: isDark ? alpha('#000', 0.2) : alpha('#fff', 0.8),
                            borderRadius: 2,
                            border: `1px dashed ${alpha(theme.palette.divider, 0.3)}`,
                        }}
                    >
                        <TruncatedText
                            text={factCheck.extracted_text}
                            maxLength={200}
                            title="Extracted Text"
                            showInModal={showInModal}
                        />
                    </Box>
                </Box>
            )}

            {/* No content message */}
            {!hasMedia && !hasCaption && !hasExtractedText && (
                <Box
                    sx={{
                        padding: 4,
                        textAlign: 'center',
                        bgcolor: alpha(theme.palette.warning.main, 0.05),
                        borderRadius: 2,
                        border: `1px dashed ${alpha(theme.palette.warning.main, 0.3)}`,
                    }}
                >
                    <Typography color="text.secondary">
                        No preview content available
                    </Typography>
                </Box>
            )}
        </Card>
    );
};

export default memo(ContentPreview);