import { useState, useEffect, useCallback, useMemo, memo, useRef } from 'react';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Box,
  Typography,
  Button,
  Avatar,
  Stack,
  Link,
  IconButton,
  Tooltip,
  Fab,
  Zoom,
  alpha,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import ExploreIcon from '@mui/icons-material/Explore';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import VerifiedIcon from '@mui/icons-material/Verified';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import { socialAPI, postsAPI, reelsAPI } from '../services/api';
import { useNotifications } from '../context/NotificationContext';
import { useInfiniteContent } from '../hooks/useInfiniteContent';
import useLocalStorage from '../hooks/useLocalStorage';
import PostCard from '../components/PostCard';
import { SkeletonFeed, EmptyState } from '../components/feedback';
import AIConsentModal from '../components/AIConsentModal';
import {
  MobileBottomSheet,
  BottomSheetOption,
  BottomSheetOptionText,
  BottomSheetOptionSubtext,
  mobileFeedCreateStyles,
  feedCreateSheetConfig,
} from '../components/mobile';

// Animation variants - Reduced for mobile performance
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0,  // Disable stagger on mobile for instant render
      delayChildren: 0,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0,
    },
  },
};

const sidebarVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0,
    },
  },
};

const profileVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { duration: 0 },
  },
};

// Styled motion components
const MotionBox = motion.create(Box);

const Feed = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { showSnackbar } = useNotifications();
  const [aiConsentGiven, setAiConsentGiven] = useLocalStorage('ai_consent_given', false);
  const [, setAiConsentDate] = useLocalStorage('ai_consent_date', null);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showCreateSheet, setShowCreateSheet] = useState(false);
  const [showCreateFab, setShowCreateFab] = useState(true);
  const createFabVisibleRef = useRef(true);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    createFabVisibleRef.current = showCreateFab;
  }, [showCreateFab]);

  // Use infinite content hook
  const {
    contentItems: feedItems,
    isLoadingInitial,
    isFetchingNextPage,
    hasNextPage,
    error,
    status,
    refetch,
    observerTarget,
    queryClient,
  } = useInfiniteContent(
    'feed',
    (page) => socialAPI.getFeed(page),
    { pageSize: 12 }
  );

  // Set page title
  useEffect(() => {
    document.title = 'Feed';
  }, []);

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);

      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      const nearTop = currentY <= 160;

      if (nearTop) {
        if (!createFabVisibleRef.current) {
          setShowCreateFab(true);
        }
        return;
      }

      if (delta > 4 && createFabVisibleRef.current) {
        // scrolling down
        setShowCreateFab(false);
      } else if (delta < -4 && !createFabVisibleRef.current) {
        // scrolling up
        setShowCreateFab(true);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
    showSnackbar('Feed refreshed!', 'success');
  };

  // Check if user has consented to AI usage
  useEffect(() => {
    if (!aiConsentGiven) {
      setShowConsentModal(true);
    }
  }, [aiConsentGiven]);

  const handleConsentAccept = () => {
    setAiConsentGiven(true);
    setAiConsentDate(new Date().toISOString());
    setShowConsentModal(false);
    showSnackbar('Thank you! You can now enjoy all AI-powered features.', 'success');
  };

  const handleCreateNavigation = useCallback((path) => {
    setShowCreateSheet(false);
    navigate(path);
  }, [navigate]);

  const handlePostUpdate = useCallback(() => {
    // Use invalidateQueries to force a refetch even if data is considered "fresh"
    // This is critical for delete operations where stale data causes broken UI
    queryClient.invalidateQueries({ queryKey: ['feed'] });
  }, [queryClient]);

  const syncPersonalContent = useCallback(async (contentId, contentType) => {
    if (!contentId || !contentType) {
      return;
    }

    // OPTIMISTIC UPDATE: Check if we have stored post/reel data from creation
    const storageKey = `pending_${contentType}_${contentId}`;
    const storedData = sessionStorage.getItem(storageKey);

    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        const normalizedItem = { ...parsedData, type: contentType, verification_status: 'not_applicable' };

        // INSTANT UI UPDATE - Add to feed cache immediately
        queryClient.setQueryData(['feed'], (current) => {
          if (!current || !Array.isArray(current.pages) || current.pages.length === 0) {
            return current;
          }

          const alreadyExists = current.pages.some(
            (page) => Array.isArray(page.feed) && page.feed.some((item) => item.id === normalizedItem.id && item.type === normalizedItem.type)
          );

          if (alreadyExists) {
            return current;
          }

          const firstPage = current.pages[0] || {};
          const firstFeed = Array.isArray(firstPage.feed) ? firstPage.feed : [];
          const pageLimit = Math.max(firstFeed.length || 0, 12);

          const updatedFirstFeed = [normalizedItem, ...firstFeed].filter((item, index, arr) => {
            return arr.findIndex((entry) => entry.id === item.id && entry.type === item.type) === index;
          }).slice(0, pageLimit);

          const updatedPages = [
            { ...firstPage, feed: updatedFirstFeed },
            ...current.pages.slice(1)
          ];

          return {
            ...current,
            pages: updatedPages
          };
        });

        // Clean up stored data
        sessionStorage.removeItem(storageKey);

        // Fetch full data in background to ensure accuracy
        setTimeout(async () => {
          try {
            const response = contentType === 'post'
              ? await postsAPI.getPost(contentId)
              : await reelsAPI.getReel(contentId);

            const payload = response?.data?.post || response?.data?.reel;
            if (payload) {
              const normalizedItem = { ...payload, type: contentType };
              queryClient.setQueryData(['feed'], (current) => {
                if (!current?.pages?.length) return current;

                const updatedPages = current.pages.map((page) => {
                  if (!Array.isArray(page.feed)) return page;
                  const updatedFeed = page.feed.map((item) =>
                    item.id === normalizedItem.id && item.type === normalizedItem.type ? normalizedItem : item
                  );
                  return { ...page, feed: updatedFeed };
                });

                return { ...current, pages: updatedPages };
              });
            }
          } catch (err) {
            console.error('[Feed] Background sync failed:', err);
          }
        }, 100);

        return;
      } catch (parseErr) {
        console.error('[Feed] Failed to parse stored data:', parseErr);
        sessionStorage.removeItem(storageKey);
      }
    }

    // Fallback: Fetch from API if no stored data
    try {
      const response = contentType === 'post'
        ? await postsAPI.getPost(contentId)
        : await reelsAPI.getReel(contentId);

      const payload = response?.data?.post || response?.data?.reel;
      if (!payload) {
        throw new Error('Missing content payload');
      }

      const normalizedItem = { ...payload, type: contentType };

      queryClient.setQueryData(['feed'], (current) => {
        if (!current || !Array.isArray(current.pages) || current.pages.length === 0) {
          return current;
        }

        const alreadyExists = current.pages.some(
          (page) => Array.isArray(page.feed) && page.feed.some((item) => item.id === normalizedItem.id && item.type === normalizedItem.type)
        );

        if (alreadyExists) {
          return current;
        }

        const firstPage = current.pages[0] || {};
        const firstFeed = Array.isArray(firstPage.feed) ? firstPage.feed : [];
        const pageLimit = Math.max(firstFeed.length || 0, 12);

        const updatedFirstFeed = [normalizedItem, ...firstFeed].filter((item, index, arr) => {
          return arr.findIndex((entry) => entry.id === item.id && entry.type === item.type) === index;
        }).slice(0, pageLimit);

        const updatedPages = [
          { ...firstPage, feed: updatedFirstFeed },
          ...current.pages.slice(1)
        ];

        return {
          ...current,
          pages: updatedPages
        };
      });
    } catch (error) {
      console.error('[Feed] Failed to sync personal content', error);
      // Use refetchQueries instead of invalidateQueries to prevent flickering
      queryClient.refetchQueries({ queryKey: ['feed'], type: 'active' });
    }
  }, [queryClient]);

  // Refetch feed when navigating back to this page with refresh state
  useEffect(() => {
    if (location.state?.refresh) {
      refetch();
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state?.refresh, refetch, navigate, location.pathname]);

  // Listen for content processing completion
  useEffect(() => {
    const handleContentComplete = (event) => {
      const { verificationStatus, contentId, contentType } = event.detail || {};

      if (verificationStatus === 'not_applicable') {
        console.log('[Feed] Personal content complete, syncing feed immediately');
        syncPersonalContent(contentId, contentType);
      } else {
        const storageKey = `pending_${contentType}_${contentId}`;
        sessionStorage.removeItem(storageKey);
        console.log('[Feed] Factual content detected - requires user action in fact-check dashboard');
      }
    };

    window.addEventListener('content-processing-complete', handleContentComplete);
    return () => {
      window.removeEventListener('content-processing-complete', handleContentComplete);
    };
  }, [syncPersonalContent]);

  // Memoized data - MUST be before early returns to maintain hook order
  const sidebarProfiles = useMemo(() => {
    const seen = new Set();
    const profiles = [];
    feedItems.forEach((item) => {
      const username = item.author?.username;
      if (!username || seen.has(username)) return;
      seen.add(username);
      profiles.push({
        username,
        name: item.author?.full_name || username,
        avatar: item.author?.profile_picture,
        isVerified: item.author?.is_verified || false,
      });
    });
    return profiles.slice(0, 5);
  }, [feedItems]);

  // Quick stats from feed
  const feedStats = useMemo(() => {
    const totalLikes = feedItems.reduce((acc, item) => acc + (item.like_count || 0), 0);
    const totalComments = feedItems.reduce((acc, item) => acc + (item.comment_count || 0), 0);
    const uniqueAuthors = new Set(feedItems.map(item => item.author?.username)).size;
    return { totalLikes, totalComments, uniqueAuthors };
  }, [feedItems]);

  if (isLoadingInitial) {
    return <SkeletonFeed />;
  }

  if (status === 'error') {
    return (
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <EmptyState
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          }
          title="Oops! Something went wrong"
          description={error?.response?.data?.error || 'Failed to load feed'}
          actionLabel="Try Again"
          onAction={() => refetch()}
        />
      </Box>
    );
  }

  if (feedItems.length === 0) {
    return (
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <EmptyState
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
            </svg>
          }
          title="Your Feed is Empty"
          description="Start exploring and following other users to see their content here."
          actionLabel="Explore Users"
          actionLink="/explore"
        />
      </Box>
    );
  }

  return (
    <>
      <AIConsentModal isOpen={showConsentModal} onAccept={handleConsentAccept} />

      {/* Animated Background Gradient */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: (theme) => theme.palette.mode === 'dark'
            ? `radial-gradient(ellipse at 20% 0%, ${alpha(theme.palette.primary.main, 0.08)} 0%, transparent 50%),
               radial-gradient(ellipse at 80% 100%, ${alpha(theme.palette.secondary.main, 0.06)} 0%, transparent 50%)`
            : `radial-gradient(ellipse at 20% 0%, ${alpha(theme.palette.primary.main, 0.04)} 0%, transparent 50%),
               radial-gradient(ellipse at 80% 100%, ${alpha(theme.palette.secondary.main, 0.03)} 0%, transparent 50%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <Box
        sx={{
          width: '100%',
          // Mobile: no padding for edge-to-edge posts
          p: { xs: 0, sm: 1, md: 1.5 },
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: 1100,
            mx: 'auto',
            display: { xs: 'flex', lg: 'grid' },
            flexDirection: { xs: 'column', lg: 'row' },
            gridTemplateColumns: { lg: 'minmax(0, 470px) 300px' },
            gap: { xs: 0, sm: 2, lg: 4 },
            alignItems: 'start',
            justifyContent: 'center',
          }}
        >
          {/* Main Feed Section */}
          <MotionBox
            component="section"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            sx={{
              width: '100%',
              maxWidth: { xs: '100%', sm: 470 },
              mx: 'auto',
            }}
          >
            {/* Feed Header - Hidden on mobile for more immersive experience */}
            <MotionBox
              variants={itemVariants}
              sx={{
                display: { xs: 'none', sm: 'flex' },
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 1.5,
                pb: 1,
                borderBottom: (theme) => `1px solid ${alpha(theme.palette.divider, 0.5)}`,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1.5,
                    background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: (theme) => `0 2px 8px ${alpha(theme.palette.primary.main, 0.25)}`,
                  }}
                >
                  <AutoAwesomeIcon sx={{ color: 'white', fontSize: 18 }} />
                </Box>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      lineHeight: 1.2,
                      background: (theme) => `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Your Feed
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                    {feedItems.length} posts • {feedStats.uniqueAuthors} creators
                  </Typography>
                </Box>
              </Box>

              <Tooltip title="Refresh Feed" arrow>
                <IconButton
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  size="small"
                  sx={{
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                    '&:hover': {
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.15),
                    },
                  }}
                >
                  <RefreshIcon
                    sx={{
                      fontSize: 20,
                      animation: isRefreshing ? 'spin 1s linear infinite' : 'none',
                      '@keyframes spin': {
                        '0%': { transform: 'rotate(0deg)' },
                        '100%': { transform: 'rotate(360deg)' },
                      },
                    }}
                  />
                </IconButton>
              </Tooltip>
            </MotionBox>

            {/* Feed Items */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 0, sm: 1.5 },
              }}
            >
              {feedItems.map((item) => (
                <MotionBox
                  key={`${item.type}-${item.id}`}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <PostCard
                    item={item}
                    type={item.type}
                    onUpdate={handlePostUpdate}
                  />
                </MotionBox>
              ))}
            </Box>

            {/* Infinite Scroll Loading */}
            {hasNextPage && (
              <Box
                ref={observerTarget}
                sx={{
                  py: 4,
                  textAlign: 'center',
                }}
              >
                {isFetchingNextPage && (
                  <MotionBox
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 2,
                      py: 4,
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        animation: 'pulse 1.5s ease-in-out infinite',
                        '@keyframes pulse': {
                          '0%, 100%': { transform: 'scale(1)', opacity: 1 },
                          '50%': { transform: 'scale(1.1)', opacity: 0.8 },
                        },
                      }}
                    >
                      <AutoAwesomeIcon sx={{ color: 'white', fontSize: 24 }} />
                    </Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Loading more content...
                    </Typography>
                  </MotionBox>
                )}
              </Box>
            )}

            {/* End of Feed Message */}
            {!hasNextPage && feedItems.length > 0 && (
              <MotionBox
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                sx={{
                  textAlign: 'center',
                  py: 4,
                  mt: 2,
                  borderTop: (theme) => `1px dashed ${alpha(theme.palette.divider, 0.5)}`,
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    bgcolor: (theme) => alpha(theme.palette.success.main, 0.1),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  <VerifiedIcon sx={{ color: 'success.main', fontSize: 28 }} />
                </Box>
                <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                  You&apos;re all caught up!
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  You&apos;ve seen all posts from the people you follow.
                </Typography>
                <Button
                  component={RouterLink}
                  to="/explore"
                  variant="outlined"
                  size="small"
                  startIcon={<ExploreIcon />}
                  sx={{
                    borderRadius: 2,
                    textTransform: 'none',
                  }}
                >
                  Discover New Content
                </Button>
              </MotionBox>
            )}
          </MotionBox>

          {/* Sidebar */}
          <MotionBox
            component="aside"
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            sx={{
              display: { xs: 'none', lg: 'block' },
              position: 'sticky',
              top: 90,
              pt: 3,
            }}
          >
            {/* Suggested Users Card - Glassmorphism */}
            <MotionBox
              variants={profileVariants}
              sx={{
                bgcolor: (theme) => alpha(theme.palette.background.paper, 0.8),
                // Glassmorphism blur - only on desktop for performance
                backdropFilter: { xs: 'none', md: 'blur(20px)' },
                WebkitBackdropFilter: { xs: 'none', md: 'blur(20px)' },
                border: (theme) => `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                borderRadius: 3,
                boxShadow: (theme) => `0 8px 32px ${alpha(theme.palette.common.black, 0.08)}`,
                p: 2.5,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Decorative gradient */}
              <Box
                sx={{
                  position: 'absolute',
                  top: -50,
                  right: -50,
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  background: (theme) => `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.15)} 0%, transparent 70%)`,
                }}
              />

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  mb: 2.5,
                  position: 'relative',
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.95rem',
                  }}
                >
                  Suggested Creators
                </Typography>
                <Button
                  component={RouterLink}
                  to="/explore"
                  variant="text"
                  size="small"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 600,
                    minWidth: 'auto',
                    px: 1,
                    fontSize: '0.8rem',
                    '&:hover': {
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                    },
                  }}
                >
                  See All
                </Button>
              </Box>

              <Stack spacing={2} component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                {sidebarProfiles.map((profile, index) => (
                  <MotionBox
                    key={profile.username}
                    component="li"
                    variants={profileVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 4 }}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      p: 1,
                      mx: -1,
                      borderRadius: 2,
                      cursor: 'pointer',
                      transition: 'background-color 0.2s ease',
                      '&:hover': {
                        bgcolor: (theme) => alpha(theme.palette.action.hover, 0.5),
                      },
                    }}
                    onClick={() => navigate(`/profile/${profile.username}`)}
                  >
                    <Box sx={{ position: 'relative' }}>
                      <Avatar
                        src={profile.avatar}
                        alt={profile.username}
                        sx={{
                          width: 48,
                          height: 48,
                          border: (theme) => `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                          fontWeight: 600,
                          background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.secondary.light} 100%)`,
                        }}
                      >
                        {!profile.avatar && profile.username.charAt(0).toUpperCase()}
                      </Avatar>
                      {profile.isVerified && (
                        <Box
                          sx={{
                            position: 'absolute',
                            bottom: -2,
                            right: -2,
                            width: 18,
                            height: 18,
                            borderRadius: '50%',
                            bgcolor: 'background.paper',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <VerifiedIcon sx={{ color: 'primary.main', fontSize: 14 }} />
                        </Box>
                      )}
                    </Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          color: 'text.primary',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        @{profile.username}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'text.secondary',
                          display: 'block',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {profile.name}
                      </Typography>
                    </Box>
                    <Button
                      component={RouterLink}
                      to={`/profile/${profile.username}`}
                      variant="contained"
                      size="small"
                      onClick={(e) => e.stopPropagation()}
                      sx={{
                        minWidth: 'auto',
                        px: 2,
                        py: 0.5,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        borderRadius: 2,
                        textTransform: 'none',
                        background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                        boxShadow: (theme) => `0 2px 8px ${alpha(theme.palette.primary.main, 0.3)}`,
                        '&:hover': {
                          boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.primary.main, 0.4)}`,
                        },
                      }}
                    >
                      View
                    </Button>
                  </MotionBox>
                ))}
              </Stack>
            </MotionBox>

            {/* Quick Stats Card */}
            <MotionBox
              variants={profileVariants}
              sx={{
                mt: 2,
                p: 2,
                borderRadius: 2,
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
                border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                  display: 'block',
                  mb: 1.5,
                }}
              >
                Feed Activity
              </Typography>
              <Stack direction="row" spacing={2} justifyContent="space-around">
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    {feedStats.totalLikes.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Likes
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                    {feedStats.totalComments.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Comments
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'info.main' }}>
                    {feedItems.length}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Posts
                  </Typography>
                </Box>
              </Stack>
            </MotionBox>

            {/* Footer */}
            <Box
              sx={{
                mt: 3,
                pt: 2,
                borderTop: (theme) => `1px solid ${alpha(theme.palette.divider, 0.3)}`,
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: 'text.disabled',
                  display: 'block',
                  mb: 1,
                }}
              >
                © {new Date().getFullYear()} D.E.M.N — AI-Powered Social
              </Typography>
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  flexWrap: 'wrap',
                }}
              >
                {['Help', 'Terms', 'Privacy'].map((item) => (
                  <Link
                    key={item}
                    href={item === 'Privacy' ? '/privacy' : '/'}
                    sx={{
                      color: 'text.disabled',
                      textDecoration: 'none',
                      fontWeight: 500,
                      fontSize: '0.7rem',
                      transition: 'color 0.2s ease',
                      '&:hover': {
                        color: 'primary.main',
                      },
                    }}
                  >
                    {item}
                  </Link>
                ))}
              </Stack>
            </Box>
          </MotionBox>
        </Box>
      </Box>

      {/* Floating Action Buttons */}
      <Box
        sx={{
          position: 'fixed',
          bottom: {
            // Floating pill nav: 2px offset + ~56px height + 8px gap
            xs: `calc(68px + env(safe-area-inset-bottom))`,
            sm: `calc(76px + env(safe-area-inset-bottom))`,
            lg: 32,
          },
          right: {
            xs: `calc(12px + env(safe-area-inset-right))`,
            sm: `calc(16px + env(safe-area-inset-right))`,
            lg: 32,
          },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 1.25,
          zIndex: 1200,
        }}
      >
        {/* Scroll to Top */}
        <Zoom in={showScrollTop}>
          <Fab
            size="small"
            onClick={scrollToTop}
            sx={{
              bgcolor: 'background.paper',
              color: 'text.primary',
              boxShadow: (theme) => `0 4px 14px ${alpha(theme.palette.common.black, 0.15)}`,
              width: 56,
              height: 56,
              '&:hover': {
                bgcolor: 'background.paper',
                transform: 'translateY(-2px)',
              },
            }}
          >
            <KeyboardArrowUpIcon />
          </Fab>
        </Zoom>

        {/* Create New Content - Mobile Only */}
        <Zoom in={isMobile && showCreateFab}>
          <Fab
            color="primary"
            onClick={() => setShowCreateSheet(true)}
            sx={{
              background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              boxShadow: (theme) => `0 4px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
              '&:hover': {
                boxShadow: (theme) => `0 6px 24px ${alpha(theme.palette.primary.main, 0.5)}`,
              },
            }}
          >
            <AddIcon />
          </Fab>
        </Zoom>
      </Box>

      <MobileBottomSheet
        open={showCreateSheet}
        onClose={() => setShowCreateSheet(false)}
        title={feedCreateSheetConfig.title}
        showDragHandle={feedCreateSheetConfig.showDragHandle}
        showHeader={feedCreateSheetConfig.showHeader}
        fullHeight={feedCreateSheetConfig.fullHeight}
        paperSx={feedCreateSheetConfig.paperSx}
      >
        <Box sx={mobileFeedCreateStyles.container}>
          <BottomSheetOption
            onClick={() => handleCreateNavigation('/create/post')}
            sx={mobileFeedCreateStyles.option}
          >
            <AutoAwesomeIcon color="primary" sx={mobileFeedCreateStyles.optionIcon} />
            <Box sx={mobileFeedCreateStyles.optionTextContainer}>
              <BottomSheetOptionText sx={mobileFeedCreateStyles.optionText}>Post</BottomSheetOptionText>
              <BottomSheetOptionSubtext sx={mobileFeedCreateStyles.optionSubtext}>Share an image with a caption.</BottomSheetOptionSubtext>
            </Box>
          </BottomSheetOption>

          <BottomSheetOption
            onClick={() => handleCreateNavigation('/create/reel')}
            sx={mobileFeedCreateStyles.option}
          >
            <VideoLibraryIcon color="secondary" sx={mobileFeedCreateStyles.optionIcon} />
            <Box sx={mobileFeedCreateStyles.optionTextContainer}>
              <BottomSheetOptionText sx={mobileFeedCreateStyles.optionText}>Reel</BottomSheetOptionText>
              <BottomSheetOptionSubtext sx={mobileFeedCreateStyles.optionSubtext}>Upload vertical video content.</BottomSheetOptionSubtext>
            </Box>
          </BottomSheetOption>
        </Box>
      </MobileBottomSheet>
    </>
  );
};

export default memo(Feed);
