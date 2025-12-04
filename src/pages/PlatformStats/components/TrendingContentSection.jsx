/**
 * Trending Content Section Component
 * Showcases trending posts and reels in an engaging carousel/grid
 */

import { Box, Typography, Card, Avatar, Stack, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import {
    Favorite as LikeIcon,
    ChatBubble as CommentIcon,
    Verified as VerifiedIcon,
    Error as DisputedIcon,
    PlayArrow as PlayIcon,
    Image as ImageIcon,
    TrendingUp as TrendingIcon,
    LocalFireDepartment as FireIcon,
} from '@mui/icons-material';
import { formatNumber, formatTimeAgo } from '../utils/helpers';

const TrendingCard = ({ item, index }) => {
    const isReel = item.type === 'reel';
    const isVerified = item.verification_status === 'verified';
    const isDisputed = item.verification_status === 'disputed';

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Card
                sx={{
                    borderRadius: '20px',
                    overflow: 'hidden',
                    background: (theme) =>
                        theme.palette.mode === 'dark'
                            ? 'rgba(30, 30, 30, 0.7)'
                            : 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    border: (theme) =>
                        `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}`,
                    transition: 'all 0.3s ease',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    '&:hover': {
                        transform: 'translateY(-8px) scale(1.02)',
                        boxShadow: (theme) =>
                            theme.palette.mode === 'dark'
                                ? '0 20px 50px rgba(0, 0, 0, 0.4)'
                                : '0 20px 50px rgba(0, 0, 0, 0.12)',
                    },
                }}
            >
                {/* Media Preview */}
                <Box
                    sx={{
                        position: 'relative',
                        paddingTop: '100%',
                        bgcolor: (theme) =>
                            theme.palette.mode === 'dark'
                                ? 'rgba(255,255,255,0.05)'
                                : 'rgba(0,0,0,0.03)',
                        overflow: 'hidden',
                    }}
                >
                    {/* Thumbnail/Image */}
                    {(item.image_url || item.thumbnail_url) ? (
                        <Box
                            component="img"
                            src={item.thumbnail_url || item.image_url}
                            alt=""
                            sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                            }}
                        />
                    ) : (
                        <Box
                            sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: (theme) =>
                                    `linear-gradient(135deg, ${theme.palette.primary.main}20 0%, ${theme.palette.secondary.main}20 100%)`,
                            }}
                        >
                            {isReel ? (
                                <PlayIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.5 }} />
                            ) : (
                                <ImageIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.5 }} />
                            )}
                        </Box>
                    )}

                    {/* Overlay badges */}
                    <Box
                        sx={{
                            position: 'absolute',
                            top: 12,
                            left: 12,
                            right: 12,
                            display: 'flex',
                            justifyContent: 'space-between',
                        }}
                    >
                        {/* Rank badge */}
                        <Chip
                            icon={<FireIcon sx={{ fontSize: 16, color: 'white !important' }} />}
                            label={`#${index + 1}`}
                            size="small"
                            sx={{
                                bgcolor: 'rgba(0,0,0,0.7)',
                                color: 'white',
                                fontWeight: 700,
                                backdropFilter: 'blur(10px)',
                            }}
                        />

                        {/* Type badge */}
                        <Chip
                            label={isReel ? 'Reel' : 'Post'}
                            size="small"
                            sx={{
                                bgcolor: isReel ? 'secondary.main' : 'primary.main',
                                color: 'white',
                                fontWeight: 600,
                            }}
                        />
                    </Box>

                    {/* Verification status */}
                    <Box
                        sx={{
                            position: 'absolute',
                            bottom: 12,
                            left: 12,
                        }}
                    >
                        {isVerified && (
                            <Chip
                                icon={<VerifiedIcon sx={{ fontSize: 16 }} />}
                                label="Verified"
                                size="small"
                                sx={{
                                    bgcolor: 'success.main',
                                    color: 'white',
                                    fontWeight: 600,
                                    '& .MuiChip-icon': { color: 'white' },
                                }}
                            />
                        )}
                        {isDisputed && (
                            <Chip
                                icon={<DisputedIcon sx={{ fontSize: 16 }} />}
                                label="Disputed"
                                size="small"
                                sx={{
                                    bgcolor: 'error.main',
                                    color: 'white',
                                    fontWeight: 600,
                                    '& .MuiChip-icon': { color: 'white' },
                                }}
                            />
                        )}
                    </Box>

                    {/* Play button for reels */}
                    {isReel && (
                        <Box
                            sx={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: 60,
                                height: 60,
                                borderRadius: '50%',
                                bgcolor: 'rgba(0,0,0,0.6)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(10px)',
                            }}
                        >
                            <PlayIcon sx={{ fontSize: 32, color: 'white' }} />
                        </Box>
                    )}
                </Box>

                {/* Content */}
                <Box sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* Author */}
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
                        <Avatar
                            src={item.author?.profile_picture}
                            sx={{ width: 32, height: 32 }}
                        >
                            {item.author?.username?.[0]?.toUpperCase()}
                        </Avatar>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography
                                sx={{
                                    fontSize: '0.8125rem',
                                    fontWeight: 600,
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                @{item.author?.username || 'user'}
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: '0.7rem',
                                    color: 'text.secondary',
                                }}
                            >
                                {formatTimeAgo(item.created_at)}
                            </Typography>
                        </Box>
                    </Stack>

                    {/* Caption */}
                    {item.caption && (
                        <Typography
                            sx={{
                                fontSize: '0.8125rem',
                                color: 'text.secondary',
                                lineHeight: 1.5,
                                mb: 2,
                                flex: 1,
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                            }}
                        >
                            {item.caption}
                        </Typography>
                    )}

                    {/* Engagement */}
                    <Stack direction="row" spacing={2}>
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                            <LikeIcon sx={{ fontSize: 18, color: 'error.main' }} />
                            <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                                {formatNumber(item.likes || 0)}
                            </Typography>
                        </Stack>
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                            <CommentIcon sx={{ fontSize: 18, color: 'primary.main' }} />
                            <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                                {formatNumber(item.comments || 0)}
                            </Typography>
                        </Stack>
                    </Stack>
                </Box>
            </Card>
        </motion.div>
    );
};

const TrendingContentSection = ({ trendingData }) => {
    const trending = trendingData?.trending || [];

    if (!trending.length) {
        return null;
    }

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
                    <Stack alignItems="center" sx={{ mb: 6 }}>
                        <Chip
                            icon={<TrendingIcon sx={{ fontSize: 18 }} />}
                            label="This Week"
                            sx={{
                                mb: 2,
                                py: 2,
                                px: 1,
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                background: (theme) =>
                                    `linear-gradient(135deg, ${theme.palette.secondary.main}20 0%, ${theme.palette.error.main}20 100%)`,
                                border: (theme) => `1px solid ${theme.palette.secondary.main}40`,
                                color: 'secondary.main',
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
                            <Box
                                component="span"
                                sx={{
                                    background: (theme) =>
                                        `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.error.main} 100%)`,
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                Trending
                            </Box>{' '}
                            Content
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: { xs: '0.9rem', sm: '1rem' },
                                color: 'text.secondary',
                                textAlign: 'center',
                                maxWidth: 500,
                                mx: 'auto',
                            }}
                        >
                            The most engaging verified content from our community this week
                        </Typography>
                    </Stack>
                </motion.div>

                {/* Trending Grid */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: 'repeat(1, 1fr)',
                            sm: 'repeat(2, 1fr)',
                            md: 'repeat(3, 1fr)',
                            lg: 'repeat(4, 1fr)',
                        },
                        gap: { xs: 2, md: 3 },
                    }}
                >
                    {trending.slice(0, 8).map((item, index) => (
                        <TrendingCard key={`${item.type}-${item.id}`} item={item} index={index} />
                    ))}
                </Box>

                {/* More indicator */}
                {trending.length > 8 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <Typography
                            sx={{
                                textAlign: 'center',
                                mt: 4,
                                color: 'text.secondary',
                                fontSize: '0.875rem',
                            }}
                        >
                            And {trending.length - 8} more trending...
                        </Typography>
                    </motion.div>
                )}
            </Box>
        </Box>
    );
};

export default TrendingContentSection;
