/**
 * ReelCard Component
 * Full-screen vertical video card - Clean, immersive experience
 * AI features are subtle and non-intrusive
 */
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Box,
    Typography,
    Avatar,
    IconButton,
    alpha,
    useTheme,
    Fab,
    ClickAwayListener,
} from '@mui/material';
import {
    Favorite as FavoriteIcon,
    FavoriteBorder as FavoriteBorderIcon,
    Comment as CommentIcon,
    Share as ShareIcon,
    VolumeUp as VolumeUpIcon,
    VolumeOff as VolumeOffIcon,
    Verified as VerifiedIcon,
    PlayArrow as PlayIcon,
    Pause as PauseIcon,
    CheckCircle as CheckCircleIcon,
    Warning as WarningIcon,
    Help as UnverifiedIcon,
    TuneRounded as ActionsIcon,
    Close as CloseIcon,
} from '@mui/icons-material';
import { BACKEND_URL } from '../../../services/api';
import { shouldShowVerificationBadge, formatCount } from '../utils/helpers';
import { ICON_SIZES, LAYOUT } from '../styles/constants';
import DEMNIcon from './DEMNIcon';

const MotionBox = motion.create(Box);

const ReelCard = ({
    reel,
    isActive,
    isMuted,
    onToggleMute,
    onLike,
    onComment,
    onShare,
    onFactCheck,
    onNavigateToProfile,
    onOpenChat,
    isLiking,
    onDoubleTap,
    showDoubleTapHeart,
}) => {
    const theme = useTheme();
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showPlayPause, setShowPlayPause] = useState(false);
    const [videoProgress, setVideoProgress] = useState(0);
    const lastTapRef = useRef(0);
    const tapTimeoutRef = useRef(null);

    // Play/pause based on visibility
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        if (isActive) {
            video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        } else {
            video.pause();
            video.currentTime = 0;
            setIsPlaying(false);
            setVideoProgress(0);
        }
    }, [isActive]);

    // Video progress tracking
    useEffect(() => {
        const video = videoRef.current;
        if (!video || !isActive) return;

        const updateProgress = () => {
            if (video.duration) {
                setVideoProgress((video.currentTime / video.duration) * 100);
            }
        };

        video.addEventListener('timeupdate', updateProgress);
        return () => video.removeEventListener('timeupdate', updateProgress);
    }, [isActive]);

    // Update mute state
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = isMuted;
        }
    }, [isMuted]);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (tapTimeoutRef.current) {
                clearTimeout(tapTimeoutRef.current);
            }
        };
    }, []);

    const handleVideoClick = () => {
        const now = Date.now();
        const timeSinceLastTap = now - lastTapRef.current;

        // Double tap detection (within 300ms)
        if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
            // Clear any pending single tap action
            if (tapTimeoutRef.current) {
                clearTimeout(tapTimeoutRef.current);
                tapTimeoutRef.current = null;
            }

            // Double tap - trigger like
            if (onDoubleTap) {
                onDoubleTap(reel);
            }
            lastTapRef.current = 0;
            return;
        }

        lastTapRef.current = now;

        // Delay single tap action to check for double tap
        tapTimeoutRef.current = setTimeout(() => {
            const video = videoRef.current;
            if (!video) return;

            if (video.paused) {
                video.play().then(() => setIsPlaying(true));
            } else {
                video.pause();
                setIsPlaying(false);
            }

            // Show play/pause indicator briefly
            setShowPlayPause(true);
            setTimeout(() => setShowPlayPause(false), 800);
        }, 200);
    };

    // Get verification icon and color based on actual API data
    const getVerificationDisplay = () => {
        const status = reel.verification_status;
        if (!status || !shouldShowVerificationBadge(status)) {
            return null; // No verify button for entertainment content
        }

        const displays = {
            verified: {
                icon: CheckCircleIcon,
                color: 'success',
                label: 'Verified'
            },
            disputed: {
                icon: WarningIcon,
                color: 'error',
                label: 'Disputed'
            },
            unverified: {
                icon: UnverifiedIcon,
                color: 'warning',
                label: 'Check'
            },
            pending: {
                icon: UnverifiedIcon,
                color: 'info',
                label: 'Check'
            },
        };
        return displays[status] || displays.unverified;
    };

    const verificationDisplay = getVerificationDisplay();
    const showFactCheckButton = reel.fact_check && verificationDisplay;

    return (
        <Box
            sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                bgcolor: 'black',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
            }}
        >
            {/* Video Container */}
            <Box
                sx={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    // Responsive max width for video container
                    maxWidth: { xs: '100%', sm: 420, md: 400, lg: 420 },
                    mx: 'auto',
                }}
            >
                {/* Video Element */}
                <Box
                    component="video"
                    ref={videoRef}
                    src={`${BACKEND_URL}${reel.video_url}`}
                    loop
                    playsInline
                    muted={isMuted}
                    onClick={handleVideoClick}
                    sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        cursor: 'pointer',
                    }}
                />

                {/* Center Overlay Layer for indicators */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        pointerEvents: 'none',
                        zIndex: 15,
                    }}
                >
                    <AnimatePresence>
                        {showPlayPause && (
                            <MotionBox
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                sx={{
                                    width: LAYOUT.playPauseIndicatorSize,
                                    height: LAYOUT.playPauseIndicatorSize,
                                    borderRadius: '50%',
                                    bgcolor: alpha(theme.palette.background.paper, 0.3),
                                    backdropFilter: 'blur(10px)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                {isPlaying ? (
                                    <PauseIcon sx={{ fontSize: ICON_SIZES.large, color: 'white' }} />
                                ) : (
                                    <PlayIcon sx={{ fontSize: ICON_SIZES.large, color: 'white' }} />
                                )}
                            </MotionBox>
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {showDoubleTapHeart && (
                            <MotionBox
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{
                                    opacity: [0, 1, 1, 0],
                                    scale: [0.5, 1.2, 1, 0.8],
                                }}
                                exit={{ opacity: 0, scale: 0 }}
                                transition={{
                                    duration: 0.8,
                                    times: [0, 0.2, 0.5, 1],
                                    ease: 'easeOut',
                                }}
                            >
                                <FavoriteIcon
                                    sx={{
                                        fontSize: { xs: 80, sm: 100, md: 120 },
                                        color: '#ff2d55',
                                        filter: 'drop-shadow(0 4px 20px rgba(255, 45, 85, 0.5))',
                                    }}
                                />
                            </MotionBox>
                        )}
                    </AnimatePresence>
                </Box>

                {/* AI Gradient Overlay - Top */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 150,
                        background: `linear-gradient(to bottom, ${alpha('#000', 0.6)} 0%, transparent 100%)`,
                        pointerEvents: 'none',
                    }}
                />

                {/* Video Progress Bar - TikTok style */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        bgcolor: alpha('#fff', 0.2),
                        zIndex: 15,
                    }}
                >
                    <MotionBox
                        sx={{
                            height: '100%',
                            bgcolor: '#fff',
                            borderRadius: '0 2px 2px 0',
                        }}
                        animate={{ width: `${videoProgress}%` }}
                        transition={{ duration: 0.1, ease: 'linear' }}
                    />
                </Box>

                {/* AI Gradient Overlay - Bottom */}
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 250,
                        background: `linear-gradient(to top, ${alpha('#000', 0.8)} 0%, ${alpha('#000', 0.4)} 50%, transparent 100%)`,
                        pointerEvents: 'none',
                    }}
                />

                {/* Right Side Actions Menu */}
                <ActionsMenu
                    theme={theme}
                    reel={reel}
                    onLike={onLike}
                    onComment={onComment}
                    onShare={onShare}
                    onFactCheck={onFactCheck}
                    onOpenChat={onOpenChat}
                    isLiking={isLiking}
                    showFactCheckButton={showFactCheckButton}
                    verificationDisplay={verificationDisplay}
                    isMuted={isMuted}
                    onToggleMute={onToggleMute}
                />

                {/* Bottom Info - Username, Caption */}
                <BottomInfo
                    reel={reel}
                    onNavigateToProfile={onNavigateToProfile}
                />
            </Box>
        </Box>
    );
};

// Actions Menu - Expandable FAB at bottom right
const ActionsMenu = ({
    theme,
    reel,
    onLike,
    onComment,
    onShare,
    onFactCheck,
    onOpenChat,
    isLiking,
    showFactCheckButton,
    verificationDisplay,
    isMuted,
    onToggleMute,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const VerifyIcon = verificationDisplay?.icon;

    const handleToggle = () => setIsOpen(!isOpen);
    const handleClose = () => setIsOpen(false);

    // Actions that should NOT close the menu (like toggling like)
    const handleLikeClick = () => {
        onLike(reel);
        // Don't close - let user see the state change
    };

    const actions = [
        {
            id: 'mute',
            icon: isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />,
            label: isMuted ? 'Sound Off' : 'Sound On',
            onClick: () => {
                onToggleMute();
            },
            color: 'white',
            keepOpen: true,
        },
        {
            id: 'like',
            icon: reel.is_liked ? <FavoriteIcon /> : <FavoriteBorderIcon />,
            label: formatCount(reel.likes_count),
            onClick: handleLikeClick,
            color: reel.is_liked ? theme.palette.error.main : 'white',
            disabled: isLiking,
            keepOpen: true, // Don't close on click
        },
        {
            id: 'comment',
            icon: <CommentIcon />,
            label: formatCount(reel.comments_count),
            onClick: () => { onComment(reel); handleClose(); },
            color: 'white',
        },
        {
            id: 'ask',
            icon: <DEMNIcon size={22} />,
            label: 'Ask',
            onClick: () => { onOpenChat(reel); handleClose(); },
            color: '#00E7FF',
            highlight: true,
        },
        ...(showFactCheckButton && VerifyIcon ? [{
            id: 'verify',
            icon: <VerifyIcon />,
            label: verificationDisplay.label,
            onClick: () => { onFactCheck(reel); handleClose(); },
            color: theme.palette[verificationDisplay.color]?.main || 'white',
        }] : []),
        {
            id: 'share',
            icon: <ShareIcon />,
            label: 'Share',
            onClick: () => { onShare(reel); handleClose(); },
            color: 'white',
        },
    ];

    return (
        <ClickAwayListener onClickAway={handleClose}>
            <Box
                sx={{
                    position: 'absolute',
                    right: { xs: 12, sm: 16 },
                    // Aligned with bottom info section
                    bottom: { xs: 16, sm: 24, md: 30 },
                    zIndex: 10,
                }}
            >
                {/* Expanded Actions */}
                <AnimatePresence>
                    {isOpen && (
                        <MotionBox
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8, y: 20 }}
                            transition={{ duration: 0.2 }}
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 1.5,
                                mb: 1.5,
                            }}
                        >
                            {actions.map((action, index) => (
                                <MotionBox
                                    key={action.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    sx={{ textAlign: 'center' }}
                                >
                                    <IconButton
                                        onClick={action.onClick}
                                        disabled={action.disabled}
                                        sx={{
                                            bgcolor: alpha('#000', 0.5),
                                            backdropFilter: 'blur(10px)',
                                            color: action.color,
                                            width: { xs: 40, sm: 44 },
                                            height: { xs: 40, sm: 44 },
                                            '&:hover': {
                                                bgcolor: alpha('#000', 0.7),
                                                transform: 'scale(1.1)',
                                            },
                                            ...(action.highlight && {
                                                border: `1px solid ${alpha('#00E7FF', 0.5)}`,
                                            }),
                                        }}
                                    >
                                        {action.icon}
                                    </IconButton>
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            display: 'block',
                                            color: action.color,
                                            fontWeight: 600,
                                            fontSize: { xs: '0.6rem', sm: '0.65rem' },
                                            textShadow: '0 1px 3px rgba(0,0,0,0.8)',
                                            mt: 0.25,
                                        }}
                                    >
                                        {action.label}
                                    </Typography>
                                </MotionBox>
                            ))}
                        </MotionBox>
                    )}
                </AnimatePresence>

                {/* FAB Toggle Button - Using TuneRounded for drawer/options feel */}
                <Fab
                    size="medium"
                    onClick={handleToggle}
                    sx={{
                        bgcolor: isOpen ? alpha('#fff', 0.15) : alpha('#000', 0.5),
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                        width: { xs: 40, sm: 44 },
                        height: { xs: 40, sm: 44 },
                        minHeight: 'unset',
                        '&:hover': {
                            bgcolor: isOpen ? alpha('#fff', 0.2) : alpha('#000', 0.7),
                        },
                    }}
                >
                    {isOpen ? <CloseIcon sx={{ fontSize: { xs: 20, sm: 22 } }} /> : <ActionsIcon sx={{ fontSize: { xs: 20, sm: 22 } }} />}
                </Fab>
            </Box>
        </ClickAwayListener>
    );
};

// Bottom Info Sub-component - Profile, Username, Caption
const BottomInfo = ({ reel, onNavigateToProfile }) => (
    <Box
        sx={{
            position: 'absolute',
            // Adjusted for all screen sizes - content area now excludes mobile nav
            bottom: { xs: 16, sm: 24, md: 30 },
            left: { xs: 12, sm: 16, md: 20 },
            right: { xs: 60, sm: 70, md: 80 },
            zIndex: 10,
        }}
    >
        {/* Profile & Username Row */}
        <Box
            onClick={() => onNavigateToProfile(reel.author?.username)}
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                cursor: 'pointer',
                mb: 0.75,
                '&:hover': { opacity: 0.85 },
            }}
        >
            {/* Profile Avatar - Small, inline with username */}
            <Avatar
                src={reel.author?.profile_picture ? `${BACKEND_URL}${reel.author.profile_picture}` : undefined}
                sx={{
                    width: { xs: 28, sm: 32 },
                    height: { xs: 28, sm: 32 },
                    border: '2px solid white',
                    fontSize: { xs: '0.75rem', sm: '0.875rem' },
                }}
            >
                {reel.author?.username?.charAt(0).toUpperCase()}
            </Avatar>

            {/* Username & Verified Badge */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography
                    variant="subtitle2"
                    sx={{
                        fontWeight: 700,
                        color: 'white',
                        textShadow: '0 1px 3px rgba(0,0,0,0.8)',
                        fontSize: { xs: '0.8rem', sm: '0.875rem' },
                    }}
                >
                    @{reel.author?.username}
                </Typography>
                {reel.author?.is_verified && (
                    <VerifiedIcon sx={{ fontSize: { xs: 12, sm: 14 }, color: '#3b82f6' }} />
                )}
            </Box>
        </Box>

        {/* Caption */}
        {reel.caption && (
            <Typography
                variant="body2"
                sx={{
                    color: 'rgba(255,255,255,0.9)',
                    textShadow: '0 1px 2px rgba(0,0,0,0.8)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    fontSize: { xs: '0.8rem', sm: '0.85rem' },
                    lineHeight: 1.4,
                }}
            >
                {reel.caption}
            </Typography>
        )}
    </Box>
);

export default ReelCard;
