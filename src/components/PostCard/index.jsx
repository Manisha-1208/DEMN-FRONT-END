import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Card,
  Box,
  Typography,
  Avatar,
  IconButton,
  Button,
  Chip,
  Link,
  Stack,
  keyframes,
  styled,
  alpha,
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Comment as CommentIcon,
  Share as ShareIcon,
  BookmarkBorder as BookmarkBorderIcon,
  MoreVert as MoreVertIcon,
  Info as InfoIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Fullscreen as FullscreenIcon,
} from '@mui/icons-material';
import { postsAPI, reelsAPI, BACKEND_URL } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { useQueryClient } from '@tanstack/react-query';
import FactCheckModal from './FactCheckModal';
import PostOptionsModal from './PostOptionsModal';
import DeleteConfirmModal from './DeleteConfirmModal';
import PostModal from './PostModal';
import CommentsModal from './CommentsModal';
import { MediaSkeleton, MediaErrorFallback } from '../feedback/Skeleton';

// Animations
const heartBeat = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  10% {
    transform: scale(0.9);
  }
  30% {
    transform: scale(1.3);
  }
  50% {
    transform: scale(1.2);
  }
  70% {
    transform: scale(1.25);
  }
  90% {
    transform: scale(1.15);
  }
`;

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

// Styled Components
const StyledPostCard = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'clickable',
})(({ theme, clickable }) => ({
  background: theme.palette.background.paper,
  overflow: 'hidden',
  transition: 'box-shadow 0.2s ease',
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  position: 'relative',
  cursor: clickable ? 'pointer' : 'default',
  // GPU acceleration
  willChange: 'auto',
  transform: 'translateZ(0)',
  // Mobile: Edge-to-edge design with seamless stacking (Instagram-like)
  // Only use borderTop - the next card's borderTop acts as separator
  borderRadius: 0,
  margin: 0,
  border: 'none',
  borderTop: `1px solid ${theme.palette.divider}`,
  // Last card needs borderBottom - but this is handled at page level if needed
  // Tablet and up: Restore card-like appearance with rounded corners, margins, and full borders
  [theme.breakpoints.up('sm')]: {
    borderRadius: theme.spacing(1.25),
    marginBottom: theme.spacing(1.25),
    border: `1px solid ${theme.palette.divider}`,
  },
  // Only enable hover effects on non-touch devices
  '@media (hover: hover) and (pointer: fine)': {
    '&:hover': {
      boxShadow: clickable ? theme.shadows[8] : theme.shadows[2],
      [theme.breakpoints.up('sm')]: {
        transform: clickable ? 'translateY(-2px)' : 'none',
      },
    },
  },
}));

const StyledHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1, 1.5),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(1),
  flexShrink: 0,
}));

const StyledMediaContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  background: 'transparent',
  flexShrink: 0,
  overflow: 'hidden',
}));

const StyledMediaWrapper = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'viewMode',
})(({ theme, viewMode }) => ({
  position: 'relative',
  width: '100%',
  // Dynamic height based on content, but constrained
  minHeight: viewMode === 'grid' ? 'auto' : 300,
  maxHeight: viewMode === 'grid' ? 'none' : 600, // Approx 4:5 ratio on typical phones
  aspectRatio: viewMode === 'grid' ? '1 / 1' : 'auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'inherit',
  overflow: 'hidden',
  // Aspect ratio handling
  '& > img, & > video': {
    width: '100%',
    height: '100%',
    maxHeight: viewMode === 'grid' ? 'none' : 600,
    objectFit: viewMode === 'grid' ? 'cover' : 'contain', // Ensure full content is visible
  },
}));

const HeartOverlay = styled(motion.div)(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: 10,
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.3))',
}));

const StyledMaximizeButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  bottom: theme.spacing(1.5),
  right: theme.spacing(1.5),
  background: 'transparent',
  color: theme.palette.mode === 'dark'
    ? 'rgba(255, 255, 255, 0.95)'
    : 'rgba(0, 0, 0, 0.85)',
  zIndex: 2,
  width: 36,
  height: 36,
  padding: theme.spacing(0.75),
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    background: 'transparent',
    transform: 'scale(1.1) translateY(-2px)',
    color: theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, 1)'
      : 'rgba(0, 0, 0, 1)',
  },
  '&:active': {
    transform: 'scale(0.95) translateY(0)',
  },
  '& svg': {
    filter: theme.palette.mode === 'dark'
      ? 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6)) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.4))'
      : 'drop-shadow(0 2px 4px rgba(255, 255, 255, 0.8)) drop-shadow(0 1px 2px rgba(255, 255, 255, 0.6))',
    transition: 'transform 0.2s ease, filter 0.2s ease',
  },
  '&:hover svg': {
    transform: 'scale(1.1)',
    filter: theme.palette.mode === 'dark'
      ? 'drop-shadow(0 3px 6px rgba(0, 0, 0, 0.7)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5))'
      : 'drop-shadow(0 3px 6px rgba(255, 255, 255, 0.9)) drop-shadow(0 2px 4px rgba(255, 255, 255, 0.7))',
  },
  [theme.breakpoints.down('sm')]: {
    width: 32,
    height: 32,
    bottom: theme.spacing(1),
    right: theme.spacing(1),
    padding: theme.spacing(0.625),
  },
}));

const StyledActions = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0.5, 1),
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(0.75, 1.5),
    gap: theme.spacing(1),
  },
}));

const StyledActionButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== 'liked' && prop !== 'factcheck',
})(({ theme, liked, factcheck }) => ({
  // Mobile: 44x44px touch targets (WCAG 2.5.5 AAA accessibility compliance)
  width: 44,
  height: 44,
  padding: theme.spacing(1.25),
  color: liked ? theme.palette.error.main : theme.palette.text.primary,
  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  // Desktop: can be slightly smaller since mouse precision is higher
  [theme.breakpoints.up('sm')]: {
    width: 40,
    height: 40,
    padding: theme.spacing(1),
  },
  ...(liked && {
    animation: `${heartBeat} 0.6s cubic-bezier(0.4, 0, 0.2, 1)`,
    '& svg': {
      filter: `drop-shadow(0 0 4px ${theme.palette.error.main})`,
    },
  }),
  ...(factcheck && {
    color: theme.palette.warning.main,
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: -2,
      borderRadius: '50%',
      padding: '2px',
      background: `linear-gradient(135deg, ${theme.palette.warning.main}, ${theme.palette.warning.light})`,
      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
      WebkitMaskComposite: 'xor',
      maskComposite: 'exclude',
      opacity: 0,
      transition: 'opacity 0.3s ease',
    },
    '&:hover:not(:disabled)': {
      background: alpha(theme.palette.warning.main, 0.1),
      transform: 'scale(1.1)',
      '&::before': {
        opacity: 0.6,
        animation: `${rotate} 3s linear infinite`,
      },
    },
  }),
  '&:hover:not(:disabled)': {
    background: theme.palette.action.hover,
    transform: 'scale(1.1)',
  },
  '&:active:not(:disabled)': {
    transform: 'scale(0.85)',
  },
  '&:disabled': {
    opacity: 0.4,
    cursor: 'not-allowed',
    filter: 'grayscale(1)',
  },
}));

const PostCard = ({ item, type, onUpdate, onClick, priority = false, viewMode = 'feed' }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showSnackbar } = useNotifications();
  const queryClient = useQueryClient();
  const [showFactCheckModal, setShowFactCheckModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showCommentsModal, setShowCommentsModal] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const lastTapRef = React.useRef(0);

  const handleDoubleTap = (e) => {
    e.stopPropagation();
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      // Double tap detected
      if (!localLiked) {
        handleLike(e);
      }
      setShowHeartAnimation(true);
      setTimeout(() => setShowHeartAnimation(false), 1000);
    } else {
      // Single tap - could be used for other actions like toggling controls
    }
    lastTapRef.current = now;
  };

  // Optimistic UI updates for likes (no reload!)
  const [localLiked, setLocalLiked] = useState(item.is_liked);
  const [localLikesCount, setLocalLikesCount] = useState(item.likes_count);

  const isPost = type === 'post';
  const contentId = item.id;

  // Sync local state with prop changes (for real-time updates from notifications)
  React.useEffect(() => {
    console.log(`[PostCard] 📊 Likes count updated for ${type} ${contentId}:`, item.likes_count);
    setLocalLikesCount(item.likes_count);
  }, [item.likes_count, type, contentId]);

  React.useEffect(() => {
    setLocalLiked(item.is_liked);
  }, [item.is_liked]);
  const isOwnPost = user && item.author && user.id === item.author.id;

  const handleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isLiking) return;

    const originalLiked = localLiked;
    const originalCount = localLikesCount;
    const newLiked = !localLiked;
    const newCount = localLiked ? originalCount - 1 : originalCount + 1;

    // Optimistic update
    setLocalLiked(newLiked);
    setLocalLikesCount(newCount);

    // Update cache optimistically with structural sharing (prevents unnecessary re-renders)
    queryClient.setQueryData(['feed'], (oldData) => {
      if (!oldData?.pages) return oldData;

      let hasChanges = false;
      const newPages = oldData.pages.map((page) => {
        if (!page.feed) return page;

        const newFeed = page.feed.map((item) => {
          if (item.id === contentId && item.type === type) {
            hasChanges = true;
            return { ...item, is_liked: newLiked, likes_count: newCount };
          }
          return item; // Keep same reference for unchanged items
        });

        return hasChanges && newFeed !== page.feed ? { ...page, feed: newFeed } : page;
      });

      return hasChanges ? { ...oldData, pages: newPages } : oldData;
    });

    queryClient.setQueryData(['explore'], (oldData) => {
      if (!oldData?.pages) return oldData;

      let hasChanges = false;
      const newPages = oldData.pages.map((page) => {
        if (!page.explore) return page;

        const newExplore = page.explore.map((item) => {
          if (item.id === contentId && item.type === type) {
            hasChanges = true;
            return { ...item, is_liked: newLiked, likes_count: newCount };
          }
          return item; // Keep same reference for unchanged items
        });

        return hasChanges && newExplore !== page.explore ? { ...page, explore: newExplore } : page;
      });

      return hasChanges ? { ...oldData, pages: newPages } : oldData;
    });

    setIsLiking(true);
    try {
      if (originalLiked) {
        isPost ? await postsAPI.unlikePost(contentId) : await reelsAPI.unlikeReel(contentId);
      } else {
        isPost ? await postsAPI.likePost(contentId) : await reelsAPI.likeReel(contentId);
        showSnackbar('Liked! ❤️', 'success', { duration: 1500 });
      }

      // Backend is updated, no need to refetch - cache is already updated
    } catch (err) {
      console.error('Failed to like:', err);
      showSnackbar('Failed to like post', 'error');

      // Rollback optimistic update
      setLocalLiked(originalLiked);
      setLocalLikesCount(originalCount);

      // Rollback cache with structural sharing
      queryClient.setQueryData(['feed'], (oldData) => {
        if (!oldData?.pages) return oldData;

        let hasChanges = false;
        const newPages = oldData.pages.map((page) => {
          if (!page.feed) return page;

          const newFeed = page.feed.map((item) => {
            if (item.id === contentId && item.type === type) {
              hasChanges = true;
              return { ...item, is_liked: originalLiked, likes_count: originalCount };
            }
            return item;
          });

          return hasChanges && newFeed !== page.feed ? { ...page, feed: newFeed } : page;
        });

        return hasChanges ? { ...oldData, pages: newPages } : oldData;
      });

      queryClient.setQueryData(['explore'], (oldData) => {
        if (!oldData?.pages) return oldData;

        let hasChanges = false;
        const newPages = oldData.pages.map((page) => {
          if (!page.explore) return page;

          const newExplore = page.explore.map((item) => {
            if (item.id === contentId && item.type === type) {
              hasChanges = true;
              return { ...item, is_liked: originalLiked, likes_count: originalCount };
            }
            return item;
          });

          return hasChanges && newExplore !== page.explore ? { ...page, explore: newExplore } : page;
        });

        return hasChanges ? { ...oldData, pages: newPages } : oldData;
      });
    } finally {
      setIsLiking(false);
    }
  };

  const handleDelete = async () => {
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      // OPTIMISTIC UPDATE: Remove from UI cache immediately for instant feedback
      const itemType = isPost ? 'post' : 'reel';

      // Remove from feed cache
      queryClient.setQueryData(['feed'], (oldData) => {
        if (!oldData?.pages) return oldData;
        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            feed: (page.feed || []).filter(
              (feedItem) => !(feedItem.id === contentId && feedItem.type === itemType)
            ),
          })),
        };
      });

      // Remove from explore cache
      queryClient.setQueryData(['explore'], (oldData) => {
        if (!oldData?.pages) return oldData;
        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            explore: (page.explore || []).filter(
              (exploreItem) => !(exploreItem.id === contentId && exploreItem.type === itemType)
            ),
          })),
        };
      });

      // Remove from profile caches (user posts/reels queries)
      const ownerUsername = item?.author?.username;
      if (ownerUsername) {
        const profileKey = [itemType === 'post' ? 'posts' : 'reels', ownerUsername];
        queryClient.setQueryData(profileKey, (oldData) => {
          if (!Array.isArray(oldData)) return oldData;
          return oldData.filter((entry) => entry?.id !== contentId);
        });
      }

      // Call backend to actually delete
      isPost ? await postsAPI.deletePost(contentId) : await reelsAPI.deleteReel(contentId);
      setShowDeleteConfirm(false);
      setShowOptionsModal(false);

      // Show success message
      showSnackbar(`${isPost ? 'Post' : 'Reel'} deleted successfully!`, 'success');

      // Invalidate queries to ensure fresh data (will refetch in background)
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['explore'] });

      if (onUpdate) {
        await onUpdate();
      } else {
        navigate('/feed');
      }
    } catch (err) {
      console.error('Failed to delete:', err);
      showSnackbar('Failed to delete. Please try again.', 'error');
      // Refetch to restore data if delete failed
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['explore'] });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSharePost = async () => {
    const shareUrl = window.location.origin + `/${isPost ? 'post' : 'reel'}/${contentId}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Check out this ${isPost ? 'post' : 'reel'} by ${item.author.username}`,
          url: shareUrl
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        showSnackbar('Link copied to clipboard!', 'success', { duration: 2000 });
      }
      setShowOptionsModal(false);
    } catch (err) {
      console.error('Failed to share:', err);
    }
  };

  const renderVerificationBadge = (status) => {
    const badges = {
      verified: { text: 'Verified', color: 'success', icon: <CheckCircleIcon sx={{ fontSize: 12 }} /> },
      disputed: { text: 'Disputed', color: 'error', icon: <WarningIcon sx={{ fontSize: 12 }} /> },
      unverified: { text: 'Unverified', color: 'default', icon: '?' },
      pending: { text: 'Pending', color: 'default', icon: '⏳' },
    };

    if (status === 'not_applicable' || status === 'no_claims' || !status) {
      return null;
    }

    const badge = badges[status] || badges.unverified;
    return (
      <Chip
        label={badge.text}
        size="small"
        icon={typeof badge.icon === 'string' ? undefined : badge.icon}
        color={badge.color}
        sx={{
          height: 20,
          fontSize: '0.65rem',
          fontWeight: 600,
          textTransform: 'capitalize',
          letterSpacing: '0.3px',
          '& .MuiChip-icon': {
            fontSize: 12,
            marginLeft: 0.5,
          },
        }}
      />
    );
  };

  const factCheck = item.fact_check;
  const verificationBadge = renderVerificationBadge(item.verification_status);
  const isClickable = !!onClick;

  return (
    <>
      <MotionPostCard
        clickable={isClickable}
        onClick={onClick}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        layout={false}
      >
        {/* Post Header */}
        <StyledHeader component="header">
          <Link
            component={RouterLink}
            to={`/profile/${item.author.username}`}
            onClick={(e) => { if (isClickable) e.preventDefault(); e.stopPropagation(); }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              textDecoration: 'none',
              flex: 1,
              minWidth: 0,
            }}
          >
            <Avatar
              src={item.author.profile_picture ? `${BACKEND_URL}${item.author.profile_picture}` : undefined}
              sx={{
                width: { xs: 28, sm: 32 },
                height: { xs: 28, sm: 32 },
                border: (theme) => `2px solid ${theme.palette.divider}`,
                bgcolor: 'primary.main',
                color: 'white',
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                fontWeight: 700,
              }}
            >
              {!item.author.profile_picture && item.author.username.charAt(0).toUpperCase()}
            </Avatar>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                color: 'text.primary',
                fontSize: { xs: '0.75rem', sm: '0.8125rem' },
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {item.author.username}
            </Typography>
          </Link>
          <Stack direction="row" spacing={1.5} alignItems="center">
            {verificationBadge && (
              <Box sx={{ flexShrink: 0 }}>
                {verificationBadge}
              </Box>
            )}
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setShowOptionsModal(true);
              }}
              title="More options"
              aria-label="More options"
              sx={{
                color: 'text.secondary',
                '&:hover': {
                  bgcolor: 'action.hover',
                  color: 'text.primary',
                },
              }}
            >
              <MoreVertIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Stack>
        </StyledHeader>

        {/* Media Content */}
        <StyledMediaContainer>
          {isPost && item.image_url && (
            <StyledMediaWrapper onClick={handleDoubleTap} viewMode={viewMode}>
              {/* Loading skeleton */}
              {!imageLoaded && !imageError && <MediaSkeleton variant="image" />}

              {/* Error fallback */}
              {imageError && <MediaErrorFallback type="image" />}

              {/* Actual image */}
              {!imageError && (
                <Box
                  component="img"
                  src={`${BACKEND_URL}${item.image_url}`}
                  alt="Post"
                  loading={priority ? "eager" : "lazy"}
                  fetchPriority={priority ? "high" : "auto"}
                  decoding="async"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                />
              )}

              {/* Heart Animation Overlay */}
              <AnimatePresence>
                {showHeartAnimation && (
                  <HeartOverlay
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3, type: 'spring' }}
                  >
                    <FavoriteIcon sx={{ fontSize: 100, color: 'white' }} />
                  </HeartOverlay>
                )}
              </AnimatePresence>

              {/* Fullscreen button - only show when image loaded successfully */}
              {imageLoaded && !imageError && (
                <StyledMaximizeButton
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowPostModal(true);
                  }}
                  title="View full image"
                  aria-label="View full image"
                >
                  <FullscreenIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />
                </StyledMaximizeButton>
              )}
            </StyledMediaWrapper>
          )}

          {!isPost && item.video_url && (
            <StyledMediaWrapper onClick={handleDoubleTap} viewMode={viewMode}>
              {/* Loading skeleton */}
              {!videoLoaded && !videoError && <MediaSkeleton variant="video" />}

              {/* Error fallback */}
              {videoError && <MediaErrorFallback type="video" />}

              {/* Actual video */}
              {!videoError && (
                <Box
                  component="video"
                  src={`${BACKEND_URL}${item.video_url}`}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedData={() => setVideoLoaded(true)}
                  onError={() => setVideoError(true)}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'center',
                    opacity: videoLoaded ? 1 : 0,
                    transition: 'opacity 0.3s ease-in-out',
                  }}
                />
              )}

              {/* Heart Animation Overlay */}
              <AnimatePresence>
                {showHeartAnimation && (
                  <HeartOverlay
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3, type: 'spring' }}
                  >
                    <FavoriteIcon sx={{ fontSize: 100, color: 'white' }} />
                  </HeartOverlay>
                )}
              </AnimatePresence>
            </StyledMediaWrapper>
          )}
        </StyledMediaContainer>

        {/* Actions */}
        <StyledActions>
          <Stack direction="row" spacing={{ xs: 2, sm: 2 }} alignItems="center">
            <StyledActionButton
              onClick={handleLike}
              liked={localLiked}
              disabled={isLiking || isClickable}
              title={localLiked ? 'Unlike' : 'Like'}
              aria-label={localLiked ? 'Unlike' : 'Like'}
            >
              {localLiked ? <FavoriteIcon sx={{ fontSize: { xs: 22, sm: 20 } }} /> : <FavoriteBorderIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />}
            </StyledActionButton>
            <StyledActionButton
              title="Comment"
              disabled={isClickable}
              onClick={(e) => {
                e.stopPropagation();
                setShowCommentsModal(true);
              }}
            >
              <CommentIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
            </StyledActionButton>
            <StyledActionButton
              title="Share"
              disabled={isClickable}
              onClick={(e) => e.stopPropagation()}
            >
              <ShareIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
            </StyledActionButton>
            {factCheck &&
              factCheck.status &&
              (factCheck.status === 'verified' ||
                factCheck.status === 'disputed' ||
                factCheck.status === 'unverified') && (
                <StyledActionButton
                  factcheck
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowFactCheckModal(true);
                  }}
                  title="View fact-check details"
                  aria-label="View fact-check details"
                >
                  <InfoIcon sx={{ fontSize: 22 }} />
                </StyledActionButton>
              )}
          </Stack>
          <StyledActionButton
            title="Save"
            disabled={isClickable}
            onClick={(e) => e.stopPropagation()}
          >
            <BookmarkBorderIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
          </StyledActionButton>
        </StyledActions>

        {/* Likes, Caption, Comments */}
        {!isClickable && (
          <>
            <Box
              sx={{
                px: 1.5,
                pb: 0.5,
                fontSize: '0.8125rem',
                color: 'text.primary',
              }}
            >
              <Typography component="span" sx={{ fontWeight: 600, fontSize: 'inherit' }}>
                {localLikesCount}
              </Typography>{' '}
              <Typography component="span" sx={{ fontSize: 'inherit' }}>
                {localLikesCount === 1 ? 'like' : 'likes'}
              </Typography>
            </Box>

            <Box
              sx={{
                px: 1.5,
                pb: 0.5,
                fontSize: '0.8125rem',
                lineHeight: 1.4,
                color: 'text.primary',
                maxHeight: 60,
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              <Link
                component={RouterLink}
                to={`/profile/${item.author.username}`}
                onClick={(e) => e.stopPropagation()}
                sx={{
                  fontWeight: 600,
                  color: 'text.primary',
                  textDecoration: 'none',
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                {item.author.username}
              </Link>
              {item.caption && (
                <Typography component="span" sx={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                  {' '}
                  {item.caption}
                </Typography>
              )}
            </Box>

            {item.comments_count > 0 && (
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCommentsModal(true);
                }}
                sx={{
                  px: 1.5,
                  pb: 1,
                  pt: 0.25,
                  fontSize: '0.75rem',
                  color: 'text.secondary',
                  textTransform: 'none',
                  justifyContent: 'flex-start',
                  minWidth: 'auto',
                  '&:hover': {
                    bgcolor: 'transparent',
                  },
                  '&:active': {
                    color: 'text.disabled',
                  },
                }}
              >
                View all {item.comments_count} comments
              </Button>
            )}
          </>
        )}

        {isClickable && (
          <Box
            sx={{
              fontSize: '0.875rem',
              color: 'primary.main',
              fontWeight: 500,
              textAlign: 'center',
              p: 1.875,
              bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.02)',
              borderTop: (theme) => `1px solid ${theme.palette.divider}`,
            }}
          >
            This content is pending verification. Click to review and publish.
          </Box>
        )}
      </MotionPostCard>

      {/* Modals */}
      <PostModal
        isOpen={showPostModal}
        onClose={() => setShowPostModal(false)}
        item={item}
        isPost={isPost}
      />

      <FactCheckModal
        isOpen={showFactCheckModal}
        onClose={() => setShowFactCheckModal(false)}
        factCheck={factCheck}
        item={item}
        renderVerificationBadge={renderVerificationBadge}
      />

      <PostOptionsModal
        isOpen={showOptionsModal}
        onClose={() => setShowOptionsModal(false)}
        isOwnPost={isOwnPost}
        isPost={isPost}
        onDelete={() => {
          setShowOptionsModal(false);
          setShowDeleteConfirm(true);
        }}
        onViewDetails={() => {
          setShowOptionsModal(false);
          navigate(`/${isPost ? 'post' : 'reel'}/${contentId}`);
        }}
        onShare={handleSharePost}
      />

      <DeleteConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        isPost={isPost}
        isDeleting={isDeleting}
        onConfirm={handleDelete}
      />

      {/* Comments Modal - Bottom Sheet on Mobile, Dialog on Desktop */}
      <CommentsModal
        open={showCommentsModal}
        onClose={() => setShowCommentsModal(false)}
        contentId={contentId}
        type={type}
        initialCommentsCount={item.comments_count}
      />
    </>
  );
};

PostCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    author: PropTypes.shape({
      id: PropTypes.number,
      username: PropTypes.string,
      profile_picture: PropTypes.string,
    }).isRequired,
    caption: PropTypes.string,
    image_url: PropTypes.string,
    video_url: PropTypes.string,
    likes_count: PropTypes.number,
    comments_count: PropTypes.number,
    is_liked: PropTypes.bool,
    verification_status: PropTypes.oneOf(['verified', 'disputed', 'unverified', 'pending', 'not_applicable', 'no_claims']),
    fact_check: PropTypes.object,
    is_edited: PropTypes.bool,
    type: PropTypes.string,
  }).isRequired,
  type: PropTypes.oneOf(['post', 'reel']).isRequired,
  onUpdate: PropTypes.func,
  onClick: PropTypes.func,
  priority: PropTypes.bool,
};

// Create motion component at module level to prevent recreation on every render
const MotionPostCard = motion.create(StyledPostCard);

// Custom comparison function to prevent unnecessary re-renders
const areEqual = (prevProps, nextProps) => {
  if (prevProps.item.id !== nextProps.item.id) return false;
  if (prevProps.type !== nextProps.type) return false;

  if (
    prevProps.item.likes_count !== nextProps.item.likes_count ||
    prevProps.item.comments_count !== nextProps.item.comments_count ||
    prevProps.item.is_liked !== nextProps.item.is_liked ||
    prevProps.item.verification_status !== nextProps.item.verification_status ||
    prevProps.item.caption !== nextProps.item.caption
  ) {
    return false;
  }

  if (
    prevProps.item.author?.id !== nextProps.item.author?.id ||
    prevProps.item.author?.username !== nextProps.item.author?.username ||
    prevProps.item.author?.profile_picture !== nextProps.item.author?.profile_picture
  ) {
    return false;
  }

  if (prevProps.onUpdate !== nextProps.onUpdate) return false;
  if (prevProps.onClick !== nextProps.onClick) return false;
  if (prevProps.priority !== nextProps.priority) return false;

  return true;
};

export default React.memo(PostCard, areEqual);

