import { memo, useMemo } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    Box,
    useMediaQuery,
    useTheme,
    Typography,
    alpha,
    Stack,
} from '@mui/material';
import { Close as CloseIcon, Article as ArticleIcon } from '@mui/icons-material';

const TextModal = ({ isOpen, onClose, title, content }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const isDark = theme.palette.mode === 'dark';

    // Memoize word count to avoid recalculating on every render
    const wordCount = useMemo(() =>
        content?.split(/\s+/).filter(Boolean).length || 0
        , [content]);

    return (
        <Dialog
            open={isOpen}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            fullScreen={isMobile}
            PaperProps={{
                sx: {
                    borderRadius: isMobile ? 0 : 4,
                    m: isMobile ? 0 : 2,
                    maxHeight: isMobile ? '100%' : '85vh',
                    background: isDark
                        ? `linear-gradient(145deg, ${alpha(theme.palette.background.paper, 0.98)} 0%, ${alpha(theme.palette.background.default, 0.95)} 100%)`
                        : `linear-gradient(145deg, #fff 0%, ${alpha(theme.palette.grey[50], 0.95)} 100%)`,
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                    boxShadow: isDark
                        ? `0 24px 80px ${alpha('#000', 0.5)}`
                        : `0 24px 80px ${alpha(theme.palette.primary.main, 0.15)}`,
                    overflow: 'hidden',
                },
            }}
            sx={{
                '& .MuiBackdrop-root': {
                    backdropFilter: 'blur(12px)',
                    backgroundColor: isDark
                        ? alpha('#000', 0.7)
                        : alpha(theme.palette.grey[900], 0.5),
                },
            }}
        >
            {/* Header */}
            <DialogTitle
                sx={{
                    pt: 3,
                    pb: 2,
                    px: 3,
                    position: 'relative',
                    background: isDark
                        ? `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`
                        : `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.03)} 100%)`,
                    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                }}
            >
                <Stack direction="row" alignItems="center" spacing={2}>
                    <Box
                        sx={{
                            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.15)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
                            borderRadius: 2.5,
                            padding: 1.25,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                        }}
                    >
                        <ArticleIcon sx={{ fontSize: 24, color: 'primary.main' }} />
                    </Box>
                    <Box sx={{ flex: 1, pr: 5 }}>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                fontSize: { xs: '1.125rem', md: '1.25rem' },
                                lineHeight: 1.3,
                            }}
                        >
                            {title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Full content view
                        </Typography>
                    </Box>
                </Stack>

                {/* Close Button */}
                <IconButton
                    aria-label="Close dialog"
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        right: 16,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'text.secondary',
                        bgcolor: isDark ? alpha('#fff', 0.05) : alpha('#000', 0.05),
                        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                        width: 40,
                        height: 40,
                        transition: 'all 0.2s ease',
                        '&:hover': {
                            bgcolor: isDark ? alpha('#fff', 0.1) : alpha('#000', 0.08),
                            transform: 'translateY(-50%) scale(1.05)',
                            color: 'error.main',
                        },
                    }}
                >
                    <CloseIcon sx={{ fontSize: 20 }} />
                </IconButton>
            </DialogTitle>

            {/* Content */}
            <DialogContent
                sx={{
                    pt: 3,
                    px: 3,
                    pb: 4,
                    overflowY: 'auto',
                    '&::-webkit-scrollbar': {
                        width: '8px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: 'transparent',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: alpha(theme.palette.primary.main, 0.2),
                        borderRadius: '4px',
                        '&:hover': {
                            background: alpha(theme.palette.primary.main, 0.3),
                        },
                    },
                }}
            >
                <Box
                    sx={{
                        padding: { xs: 2, md: 3 },
                        background: isDark
                            ? alpha('#000', 0.2)
                            : alpha(theme.palette.grey[50], 0.5),
                        borderRadius: 3,
                        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                        position: 'relative',
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '4px',
                            height: '100%',
                            background: `linear-gradient(180deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                            borderRadius: '4px 0 0 4px',
                        },
                    }}
                >
                    <Typography
                        sx={{
                            whiteSpace: 'pre-wrap',
                            lineHeight: 1.8,
                            fontSize: { xs: '0.9375rem', md: '1rem' },
                            color: 'text.primary',
                            fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                        }}
                    >
                        {content}
                    </Typography>
                </Box>

                {/* Word count */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        marginTop: 2,
                    }}
                >
                    <Typography
                        variant="caption"
                        sx={{
                            color: 'text.secondary',
                            padding: '4px 12px',
                            bgcolor: alpha(theme.palette.primary.main, 0.05),
                            borderRadius: 2,
                            fontWeight: 500,
                        }}
                    >
                        {wordCount} words
                    </Typography>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default memo(TextModal);