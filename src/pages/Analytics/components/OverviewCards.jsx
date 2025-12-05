import { memo, useMemo } from 'react';
import { Grid, Card, CardContent, Typography, Box, useMediaQuery, useTheme } from '@mui/material';
import {
    Image as ImageIcon,
    VideoLibrary as VideoIcon,
    People as PeopleIcon,
    ThumbUp as ThumbUpIcon,
    Comment as CommentIcon,
    TrendingUp as TrendingIcon,
} from '@mui/icons-material';
import { formatNumber } from '../utils/helpers';

const OverviewCards = ({ userStats }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const shouldAnimate = !isMobile && !prefersReducedMotion;

    // Memoize cards config to prevent recreation on every render
    const cards = useMemo(() => [
        {
            icon: ImageIcon,
            value: userStats.content_stats.total_posts,
            label: 'Total Posts',
            color: 'primary.main',
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            shadowColor: 'rgba(102, 126, 234, 0.4)',
        },
        {
            icon: VideoIcon,
            value: userStats.content_stats.total_reels,
            label: 'Total Reels',
            color: 'secondary.main',
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            shadowColor: 'rgba(240, 147, 251, 0.4)',
        },
        {
            icon: PeopleIcon,
            value: formatNumber(userStats.audience_stats.followers_count),
            label: 'Followers',
            color: 'info.main',
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            shadowColor: 'rgba(79, 172, 254, 0.4)',
        },
        {
            icon: ThumbUpIcon,
            value: formatNumber(userStats.engagement_stats.total_likes),
            label: 'Total Likes',
            color: 'success.main',
            gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            shadowColor: 'rgba(67, 233, 123, 0.4)',
        },
        {
            icon: CommentIcon,
            value: formatNumber(userStats.engagement_stats.total_comments),
            label: 'Total Comments',
            color: 'warning.main',
            gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            shadowColor: 'rgba(250, 112, 154, 0.4)',
        },
        {
            icon: TrendingIcon,
            value: `${userStats.engagement_stats.avg_engagement_rate.toFixed(1)}%`,
            label: 'Avg Engagement',
            color: 'primary.light',
            gradient: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
            shadowColor: 'rgba(168, 85, 247, 0.4)',
        },
    ], [userStats]);

    return (
        <Grid
            container
            spacing={{ xs: 1.5, sm: 2, md: 2.5 }}
            sx={{ marginBottom: 4 }}
            justifyContent="center"
        >
            {cards.map((card, index) => {
                const IconComponent = card.icon;
                return (
                    <Grid item xs={6} sm={4} md={2} key={index}>
                        <Card
                            sx={{
                                height: '100%',
                                background: card.gradient,
                                color: 'white',
                                borderRadius: 4,
                                boxShadow: `0 8px 25px ${card.shadowColor}`,
                                transition: shouldAnimate ? 'transform 0.2s ease, box-shadow 0.2s ease' : 'none',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                willChange: shouldAnimate ? 'transform' : 'auto',
                                '&:hover': shouldAnimate ? {
                                    transform: 'translateY(-4px)',
                                    boxShadow: `0 12px 30px ${card.shadowColor}`,
                                } : {},
                                '&:active': shouldAnimate ? {
                                    transform: 'scale(0.98)',
                                } : {},
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)',
                                    pointerEvents: 'none',
                                },
                                '&::after': shouldAnimate ? {
                                    content: '""',
                                    position: 'absolute',
                                    top: '-50%',
                                    left: '-50%',
                                    width: '200%',
                                    height: '200%',
                                    background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                                    pointerEvents: 'none',
                                } : {},
                            }}
                        >
                            <CardContent
                                sx={{
                                    textAlign: 'center',
                                    padding: { xs: 2, md: 2.5 },
                                    position: 'relative',
                                    zIndex: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                }}
                            >
                                <Box
                                    sx={{
                                        bgcolor: 'rgba(255, 255, 255, 0.25)',
                                        backdropFilter: { xs: 'none', md: 'blur(8px)' },
                                        borderRadius: 3,
                                        padding: 1.5,
                                        display: 'inline-flex',
                                        marginBottom: 1.5,
                                        border: '1px solid rgba(255, 255, 255, 0.3)',
                                        transition: shouldAnimate ? 'transform 0.2s ease' : 'none',
                                        '&:hover': shouldAnimate ? { transform: 'scale(1.05)' } : {},
                                    }}
                                >
                                    <IconComponent sx={{ fontSize: { xs: 28, md: 32 } }} />
                                </Box>
                                <Typography
                                    variant="h4"
                                    sx={{
                                        fontWeight: 800,
                                        fontSize: { xs: '1.5rem', md: '1.875rem' },
                                        marginBottom: 0.5,
                                        textShadow: '0 2px 8px rgba(0,0,0,0.2)',
                                        letterSpacing: '-0.5px',
                                    }}
                                >
                                    {card.value}
                                </Typography>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        fontSize: { xs: '0.6875rem', md: '0.75rem' },
                                        fontWeight: 700,
                                        opacity: 0.95,
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px',
                                    }}
                                >
                                    {card.label}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                );
            })}
        </Grid>
    );
};

export default memo(OverviewCards);