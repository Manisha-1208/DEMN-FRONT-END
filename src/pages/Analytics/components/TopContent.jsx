import { useState, useCallback } from 'react';
import { Card, Typography, Box, Stack, IconButton, Tooltip, alpha, useTheme, CircularProgress, useMediaQuery } from '@mui/material';
import { EmojiEvents as TrophyIcon, Comment, TrendingUp, Image as ImageIcon, VideoLibrary as VideoIcon, ThumbUp } from '@mui/icons-material';
import { motion } from 'framer-motion';
import useThemeTokens from '../../../hooks/useThemeTokens';
import PostModal from '../../../components/PostCard/PostModal';
import { postsAPI, reelsAPI } from '../../../services/api';
import { useNotifications } from '../../../context/NotificationContext';

const TopContent = ({ topContent }) => {
    const [selectedContent, setSelectedContent] = useState(null);
    const [loadingContent, setLoadingContent] = useState(false);
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const shouldAnimate = !isMobile && !prefersReducedMotion;
    const themeTokens = useThemeTokens();
    const { showSnackbar } = useNotifications();

    // Rank badge gradients
    const rankGradients = [
        'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)', // Gold
        'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)', // Silver
        'linear-gradient(135deg, #cd7c2a 0%, #b45309 100%)', // Bronze
        'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', // Purple
        'linear-gradient(135deg, #ec4899 0%, #db2777 100%)', // Pink
    ];

    // Animation variants - simplified and conditional
    const listItemVariants = shouldAnimate ? {
        hidden: { opacity: 0, x: 20 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.05, duration: 0.2 },
        }),
    } : {
        hidden: { opacity: 1, x: 0 },
        visible: { opacity: 1, x: 0 },
    };

    // Fetch full content data when opening modal
    const handleContentClick = useCallback(async (content) => {
        if (loadingContent) return; // Prevent multiple clicks
        
        setLoadingContent(true);
        try {
            const response = content.type === 'post'
                ? await postsAPI.getPost(content.id)
                : await reelsAPI.getReel(content.id);
            
            // Response structure: { data: { post: {...} } } or { data: { reel: {...} } }
            const fullContent = response.data[content.type];
            
            if (!fullContent) {
                throw new Error('Content not found in response');
            }
            
            // Validate that required fields exist
            if (!fullContent.author || !fullContent.author.username) {
                throw new Error('Content missing author information');
            }
            
            // Ensure the content has the type field
            const contentWithType = { ...fullContent, type: content.type };
            setSelectedContent(contentWithType);
        } catch (error) {
            console.error('Failed to fetch content:', error);
            showSnackbar(error.message || 'Failed to load content', 'error');
            setSelectedContent(null); // Ensure modal doesn't open with invalid data
        } finally {
            setLoadingContent(false);
        }
    }, [loadingContent, showSnackbar]);

    return (
        <Card
            component={motion.div}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            sx={{
                bgcolor: isDark ? alpha(theme.palette.background.paper, 0.8) : 'background.paper',
                backdropFilter: { xs: 'none', md: 'blur(10px)' },
                border: '1px solid',
                borderColor: isDark ? alpha(theme.palette.divider, 0.2) : 'divider',
                padding: { xs: 2, sm: 3 },
                borderRadius: 4,
                boxShadow: isDark
                    ? '0 8px 32px rgba(0, 0, 0, 0.3)'
                    : '0 8px 32px rgba(0, 0, 0, 0.08)',
                height: { xs: 450, md: 500 },
                width: '100%',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #fbbf24, #f59e0b, #cd7c2a)',
                },
            }}
        >
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: 1.5, flexShrink: 0 }}>
                <Box
                    component={shouldAnimate ? motion.div : 'div'}
                    {...(shouldAnimate && {
                        animate: { rotate: [0, -5, 5, 0] },
                        transition: { duration: 3, repeat: Infinity, repeatDelay: 5 },
                    })}
                    sx={{
                        background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.2) 0%, rgba(245, 158, 11, 0.2) 100%)',
                        borderRadius: 2.5,
                        padding: 1.25,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        border: '1px solid rgba(251, 191, 36, 0.3)',
                    }}
                >
                    <TrophyIcon sx={{ fontSize: 24, color: '#f59e0b' }} />
                </Box>
                <Box>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            color: 'text.primary',
                            fontSize: { xs: '1rem', sm: '1.125rem' },
                            lineHeight: 1.2,
                        }}
                    >
                        Top Performers
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Best content by engagement
                    </Typography>
                </Box>
            </Stack>

            {topContent && topContent.length > 0 ? (
                <Box
                    sx={{
                        flex: 1,
                        overflowY: 'auto',
                        overflowX: 'hidden',
                        paddingRight: 0.5,
                        '&::-webkit-scrollbar': {
                            width: '6px',
                        },
                        '&::-webkit-scrollbar-track': {
                            backgroundColor: 'transparent',
                        },
                        '&::-webkit-scrollbar-thumb': {
                            backgroundColor: alpha(theme.palette.divider, 0.5),
                            borderRadius: '3px',
                            '&:hover': {
                                backgroundColor: alpha(theme.palette.text.disabled, 0.5),
                            },
                        },
                    }}
                >
                    <Stack spacing={{ xs: 1.5, sm: 2 }}>
                        {topContent.map((content, index) => (
                            <Box
                                key={`top-${content.type}-${content.id}-${index}`}
                                component={shouldAnimate ? motion.div : 'div'}
                                {...(shouldAnimate && {
                                    custom: index,
                                    variants: listItemVariants,
                                    initial: "hidden",
                                    animate: "visible",
                                    whileHover: {
                                        x: -2,
                                        scale: 1.005,
                                    },
                                })}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: { xs: 1.5, sm: 2 },
                                    padding: { xs: 1.5, sm: 2 },
                                    bgcolor: isDark ? alpha(theme.palette.background.default, 0.5) : 'background.default',
                                    borderRadius: 3,
                                    border: '1px solid',
                                    borderColor: isDark ? alpha(theme.palette.divider, 0.2) : 'divider',
                                    transition: shouldAnimate ? 'transform 0.2s ease, box-shadow 0.2s ease' : 'none',
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    cursor: 'pointer',
                                    '&:hover': shouldAnimate ? {
                                        boxShadow: isDark
                                            ? '0 8px 25px rgba(0, 0, 0, 0.4)'
                                            : '0 8px 25px rgba(0, 0, 0, 0.12)',
                                    } : {},
                                }}
                                onClick={() => handleContentClick(content)}
                            >
                                {/* Rank Badge */}
                                <Box
                                    component={shouldAnimate ? motion.div : 'div'}
                                    {...(shouldAnimate && {
                                        whileHover: { scale: 1.05 },
                                    })}
                                    sx={{
                                        minWidth: { xs: '36px', sm: '42px' },
                                        height: { xs: '36px', sm: '42px' },
                                        borderRadius: 2.5,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 800,
                                        fontSize: { xs: '0.875rem', sm: '1rem' },
                                        background: rankGradients[index] || rankGradients[3],
                                        color: 'white',
                                        boxShadow: index < 3
                                            ? `0 4px 15px ${alpha(index === 0 ? '#f59e0b' : index === 1 ? '#64748b' : '#b45309', 0.5)}`
                                            : '0 4px 15px rgba(99, 102, 241, 0.3)',
                                        flexShrink: 0,
                                        textShadow: '0 1px 2px rgba(0,0,0,0.2)',
                                    }}
                                >
                                    #{index + 1}
                                </Box>

                                {/* Content Details */}
                                <Box sx={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                                    <Stack direction="row" alignItems="center" spacing={0.75} sx={{ marginBottom: 0.5 }}>
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: 22,
                                                height: 22,
                                                borderRadius: 1.5,
                                                bgcolor: content.type === 'post'
                                                    ? alpha(themeTokens.primary, 0.15)
                                                    : alpha(themeTokens.secondary, 0.15),
                                            }}
                                        >
                                            {content.type === 'post' ? (
                                                <ImageIcon sx={{ fontSize: 14, color: 'primary.main' }} />
                                            ) : (
                                                <VideoIcon sx={{ fontSize: 14, color: 'secondary.main' }} />
                                            )}
                                        </Box>
                                        <Typography
                                            sx={{
                                                fontSize: { xs: '0.8125rem', sm: '0.875rem' },
                                                fontWeight: 700,
                                                color: 'text.primary',
                                            }}
                                        >
                                            {content.type === 'post' ? 'Post' : 'Reel'}
                                        </Typography>
                                    </Stack>
                                    <Typography
                                        sx={{
                                            fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                                            color: 'text.secondary',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                            marginBottom: 0.75,
                                        }}
                                    >
                                        {content.caption ? content.caption.substring(0, 40) + '...' : 'No caption'}
                                    </Typography>
                                    <Stack direction="row" spacing={1.5} flexWrap="wrap">
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <ThumbUp sx={{ fontSize: 13, color: 'text.disabled' }} />
                                            <Typography sx={{ fontSize: '0.6875rem', fontWeight: 600, color: 'text.primary' }}>
                                                {content.likes_count}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <Comment sx={{ fontSize: 13, color: 'text.disabled' }} />
                                            <Typography sx={{ fontSize: '0.6875rem', fontWeight: 600, color: 'text.primary' }}>
                                                {content.comments_count}
                                            </Typography>
                                        </Box>
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 0.5,
                                                bgcolor: alpha('#f59e0b', 0.15),
                                                padding: '2px 8px',
                                                borderRadius: 1.5,
                                            }}
                                        >
                                            <TrendingUp sx={{ fontSize: 13, color: '#f59e0b' }} />
                                            <Typography sx={{ fontSize: '0.6875rem', fontWeight: 700, color: '#f59e0b' }}>
                                                {content.engagement_rate.toFixed(1)}%
                                            </Typography>
                                        </Box>
                                    </Stack>
                                </Box>

                                {/* Action Button */}
                                <Tooltip title={content.type === 'post' ? 'View Post' : 'View Reel'} arrow>
                                    <span>
                                        <IconButton
                                            component={shouldAnimate ? motion.button : 'button'}
                                            {...(shouldAnimate && {
                                                whileHover: { scale: 1.05 },
                                                whileTap: { scale: 0.98 },
                                            })}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleContentClick(content);
                                            }}
                                            disabled={loadingContent}
                                            sx={{
                                                flexShrink: 0,
                                                background: content.type === 'post'
                                                    ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                                                    : 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                                                color: 'white',
                                                width: { xs: 36, sm: 40 },
                                                height: { xs: 36, sm: 40 },
                                                boxShadow: content.type === 'post'
                                                    ? '0 4px 15px rgba(99, 102, 241, 0.3)'
                                                    : '0 4px 15px rgba(236, 72, 153, 0.3)',
                                                '&:hover:not(:disabled)': {
                                                    background: content.type === 'post'
                                                        ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)'
                                                        : 'linear-gradient(135deg, #db2777 0%, #be185d 100%)',
                                                    boxShadow: content.type === 'post'
                                                        ? '0 6px 20px rgba(99, 102, 241, 0.4)'
                                                        : '0 6px 20px rgba(236, 72, 153, 0.4)',
                                                },
                                                '&:disabled': {
                                                    opacity: 0.7,
                                                },
                                            }}
                                        >
                                            {loadingContent ? (
                                                <CircularProgress size={16} sx={{ color: 'white' }} />
                                            ) : content.type === 'post' ? (
                                                <ImageIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
                                            ) : (
                                                <VideoIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
                                            )}
                                        </IconButton>
                                    </span>
                                </Tooltip>
                            </Box>
                        ))}
                    </Stack>
                </Box>
            ) : (
                <Box
                    component={shouldAnimate ? motion.div : 'div'}
                    {...(shouldAnimate && {
                        initial: { opacity: 0, scale: 0.9 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 0.3 },
                    })}
                    sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: { xs: 2, sm: 3 },
                        color: 'text.secondary',
                        textAlign: 'center',
                    }}
                >
                    <Box
                        component={shouldAnimate ? motion.div : 'div'}
                        {...(shouldAnimate && {
                            animate: { rotate: [0, 5, -5, 0] },
                            transition: { duration: 3, repeat: Infinity, repeatDelay: 3 },
                        })}
                        sx={{ fontSize: { xs: '48px', sm: '56px' }, marginBottom: 2 }}
                    >
                        🏆
                    </Box>
                    <Typography
                        sx={{
                            fontSize: { xs: '1rem', sm: '1.125rem' },
                            marginBottom: 1,
                            fontWeight: 700,
                            color: 'text.primary',
                        }}
                    >
                        No Content Yet
                    </Typography>
                    <Typography sx={{ fontSize: { xs: '0.8125rem', sm: '0.875rem' }, color: 'text.secondary' }}>
                        Create content to see your top performers
                    </Typography>
                </Box>
            )}

            {/* Post/Reel Modal */}
            {selectedContent && (
                <PostModal
                    isOpen={!!selectedContent}
                    onClose={() => setSelectedContent(null)}
                    item={selectedContent}
                    isPost={selectedContent.type === 'post'}
                />
            )}
        </Card>
    );
};
export default TopContent;