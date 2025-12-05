import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Typography,
  Avatar,
  Button,
  Tabs,
  Tab,
  Stack,
  Chip,
  alpha,
  useTheme,
  useMediaQuery,
  CircularProgress,
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear as ClearIcon,
  Person as PersonIcon,
  GridView as GridIcon,
  Explore as ExploreIcon,
  VerifiedUser as VerifiedIcon,
  Favorite as FavoriteIcon,
  Comment as CommentIcon,
  PlayArrow as PlayIcon,
  VideoLibrary as VideoIcon,
} from '@mui/icons-material';
import { socialAPI, usersAPI, BACKEND_URL } from '../services/api';
import { useInfiniteContent } from '../hooks/useInfiniteContent';
import PostCard from '../components/PostCard';
import PostModal from '../components/PostCard/PostModal';
import { SkeletonExplore, EmptyState } from '../components/feedback';

// Animation variants - Disabled for mobile performance
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0,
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

const MotionBox = motion.create(Box);

const Explore = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(0); // 0 = Content, 1 = Users
  const [userSearchResults, setUserSearchResults] = useState([]);
  const [isSearchingUsers, setIsSearchingUsers] = useState(false);
  const [userSearchError, setUserSearchError] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [imageErrors, setImageErrors] = useState(new Set());
  const [playingVideos, setPlayingVideos] = useState(new Set());
  const videoRefs = useRef({});

  // Memoized onUpdate callback
  const handlePostUpdate = useCallback(() => {
    // Use invalidateQueries to force a refetch even if data is considered "fresh"
    // This is critical for delete operations where stale data causes broken UI
    queryClient.invalidateQueries({ queryKey: ['explore'] });
  }, [queryClient]);

  // Infinite content hook for posts/reels
  const {
    contentItems: exploreItems,
    isLoadingInitial,
    isFetchingNextPage,
    hasNextPage,
    error,
    status,
    refetch,
    observerTarget,
  } = useInfiniteContent(
    'explore',
    (page) => socialAPI.getExplore(page),
    {
      pageSize: 12,
      enabled: true,
      staleTime: 60000,
      cacheTime: 300000,
    }
  );

  // Set page title
  useEffect(() => {
    document.title = 'Explore';
  }, []);

  // Search users when query changes and tab is Users
  useEffect(() => {
    const searchUsers = async () => {
      if (activeTab !== 1 || !searchQuery.trim()) {
        setUserSearchResults([]);
        return;
      }

      setIsSearchingUsers(true);
      setUserSearchError(null);

      try {
        const response = await usersAPI.searchUsers(searchQuery.trim());
        setUserSearchResults(response.data.users || []);
      } catch (err) {
        console.error('User search failed:', err);
        setUserSearchError('Failed to search users');
        setUserSearchResults([]);
      } finally {
        setIsSearchingUsers(false);
      }
    };

    const debounceTimer = setTimeout(searchUsers, 300);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery, activeTab]);

  // Listen for content processing completion
  useEffect(() => {
    const handleContentComplete = (event) => {
      const { verificationStatus } = event.detail;
      if (verificationStatus === 'not_applicable') {
        queryClient.invalidateQueries({ queryKey: ['explore'] });
      }
    };

    window.addEventListener('content-processing-complete', handleContentComplete);
    return () => {
      window.removeEventListener('content-processing-complete', handleContentComplete);
    };
  }, [queryClient]);

  // Filter content based on search query (for Content tab) AND filter out items without media
  const filteredContent = useMemo(() => {
    let content = exploreItems;
    
    // First, filter out items without media (SDET approach)
    // For posts: need image_url
    // For reels: need either thumbnail_url OR video_url (video_url can be used as fallback)
    content = content.filter((item) => {
      if (item.type === 'post') {
        return !!item.image_url;
      } else if (item.type === 'reel') {
        // Reels can have thumbnail_url OR video_url (use video_url as fallback)
        return !!(item.thumbnail_url || item.video_url);
      }
      return false; // Unknown type, filter out
    });

    // Then apply search filter if query exists
    if (activeTab === 0 && searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      content = content.filter((item) => {
        const username = item.author?.username?.toLowerCase() || '';
        const fullName = item.author?.full_name?.toLowerCase() || '';
        const caption = item.caption?.toLowerCase() || '';

        return (
          username.includes(query) ||
          fullName.includes(query) ||
          caption.includes(query)
        );
      });
    }

    return content;
  }, [searchQuery, exploreItems, activeTab]);

  // Intersection Observer for video autoplay
  useEffect(() => {
    if (activeTab !== 0) return; // Only for content tab

    const observerOptions = {
      root: null,
      rootMargin: '100px',
      threshold: 0.3,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const videoId = entry.target.dataset.videoId;
        if (!videoId) return;

        const video = entry.target;
        if (!video || video.tagName !== 'VIDEO') return;

        if (entry.isIntersecting) {
          // Play video when it comes into view
          video.play().then(() => {
            setPlayingVideos((prev) => new Set([...prev, videoId]));
          }).catch((err) => {
            // Autoplay might be blocked by browser
            console.log('Video autoplay prevented:', err);
          });
        } else {
          // Pause video when it goes out of view
          video.pause();
          setPlayingVideos((prev) => {
            const next = new Set(prev);
            next.delete(videoId);
            return next;
          });
        }
      });
    }, observerOptions);

    // Observe all video elements after a short delay to ensure they're rendered
    const timeoutId = setTimeout(() => {
      Object.values(videoRefs.current).forEach((video) => {
        if (video && video.tagName === 'VIDEO') {
          observer.observe(video);
        }
      });
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [filteredContent, activeTab]);

  const shouldShowInfiniteScroll = activeTab === 0 && !searchQuery && hasNextPage;

  const handleSearchChange = (e) => {
    const value = e.target.value;
    // Client-side validation: Backend limits search to 100 chars
    if (value.length > 100) {
      return; // maxLength on input will prevent this, but double-check
    }
    setSearchQuery(value);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setUserSearchResults([]);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    // Don't clear search when switching tabs
  };

  if (isLoadingInitial && activeTab === 0) {
    return <SkeletonExplore />;
  }

  if (status === 'error' && activeTab === 0) {
    return (
      <Box sx={{ width: '100%', p: { xs: 2, sm: 3 } }}>
        <EmptyState
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          }
          title="Couldn't Load Content"
          description={error?.response?.data?.error || 'Failed to load content'}
          actionLabel="Try Again"
          onAction={() => refetch()}
        />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      {/* Animated Background */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: (theme) => theme.palette.mode === 'dark'
            ? `radial-gradient(ellipse at 50% 0%, ${alpha(theme.palette.primary.main, 0.1)} 0%, transparent 50%)`
            : `radial-gradient(ellipse at 50% 0%, ${alpha(theme.palette.primary.main, 0.05)} 0%, transparent 50%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          px: { xs: 0, sm: 2, md: 3 },
          pb: { xs: 10, sm: 4 },
        }}
      >
        {/* Header Section */}
        <Box
          sx={{
            pt: { xs: 2, sm: 3 },
            pb: { xs: 1.5, sm: 2 },
            px: { xs: 2, sm: 0 },
            mb: { xs: 2, sm: 3 },
          }}
        >
          {/* Page Title - Hidden on mobile for more space */}
          <Box
            sx={{
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
              gap: 1.5,
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
              }}
            >
              <ExploreIcon sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                background: (theme) => `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Explore
            </Typography>
          </Box>

          {/* Search Bar */}
          <Box
            sx={{
              maxWidth: 600,
              mx: 'auto',
              mb: { xs: 1.5, sm: 2 },
            }}
          >
            <TextField
              fullWidth
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder={activeTab === 0 ? "Search posts..." : "Search users..."}
              variant="outlined"
              size={isMobile ? "small" : "medium"}
              inputProps={{ maxLength: 100 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon
                      sx={{
                        color: 'text.disabled',
                        fontSize: { xs: '1rem', sm: '1.25rem' },
                      }}
                    />
                  </InputAdornment>
                ),
                endAdornment: searchQuery && (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={clearSearch}
                      size="small"
                      sx={{
                        color: 'text.disabled',
                        p: { xs: 0.5, sm: 1 },
                        '&:hover': {
                          bgcolor: 'error.main',
                          color: 'error.contrastText',
                        },
                      }}
                    >
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '9999px',
                  bgcolor: (theme) => alpha(theme.palette.background.paper, 0.8),
                  // Blur only on tablet+ for mobile performance
                  backdropFilter: { xs: 'none', sm: 'blur(10px)' },
                  transition: 'all 0.2s ease-out',
                  '&:hover': {
                    bgcolor: 'background.paper',
                  },
                  '&.Mui-focused': {
                    bgcolor: 'background.paper',
                    boxShadow: (theme) => `0 0 0 3px ${alpha(theme.palette.primary.main, 0.2)}`,
                  },
                },
                '& .MuiInputBase-input': {
                  fontSize: { xs: '0.875rem', sm: '0.9375rem' },
                  py: { xs: 1, sm: 1.5 },
                },
              }}
            />
          </Box>

          {/* Tabs */}
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            centered
            sx={{
              minHeight: { xs: 40, sm: 48 },
              '& .MuiTabs-indicator': {
                height: 3,
                borderRadius: '3px 3px 0 0',
                background: (theme) => `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              },
              '& .MuiTab-root': {
                minHeight: { xs: 40, sm: 48 },
                minWidth: { xs: 100, sm: 140 },
                fontSize: { xs: '0.8rem', sm: '0.9rem' },
                fontWeight: 600,
                textTransform: 'none',
                gap: 0.5,
              },
            }}
          >
            <Tab
              icon={<GridIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />}
              iconPosition="start"
              label="Content"
            />
            <Tab
              icon={<PersonIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />}
              iconPosition="start"
              label="Users"
            />
          </Tabs>
        </Box>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {activeTab === 0 ? (
            /* Content Tab */
            <MotionBox
              key="content-tab"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
            >
              {/* Search Results Count */}
              {searchQuery && activeTab === 0 && (
                <Typography
                  variant="body2"
                  sx={{
                    textAlign: 'center',
                    color: 'text.secondary',
                    mb: 2,
                    px: 2,
                  }}
                >
                  Found <strong>{filteredContent.length}</strong> result{filteredContent.length !== 1 ? 's' : ''}
                </Typography>
              )}

              {searchQuery && filteredContent.length === 0 ? (
                <EmptyState
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                  }
                  title="No Results Found"
                  description={`No content found for "${searchQuery}"`}
                  actionLabel="Clear Search"
                  onAction={clearSearch}
                />
              ) : exploreItems.length === 0 ? (
                <EmptyState
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                  }
                  title="No Content to Explore"
                  description="Check back later for trending content"
                  actionLabel="Refresh"
                  onAction={() => refetch()}
                />
              ) : (
                /* Content Grid - Instagram-style Quilt Layout (3 columns on all breakpoints) */
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: { xs: 0.5, sm: 1, md: 1.5 },
                    gridAutoFlow: 'dense',
                    maxWidth: 1400,
                    mx: 'auto',
                    px: { xs: 0, sm: 0 },
                  }}
                >
                  {filteredContent.map((item, index) => {
                    // Every 12th item (index 11, 23, 35, etc.) is a "Big Block"
                    const isBigBlock = (index + 1) % 12 === 0;
                    const itemKey = `${item.type}-${item.id}`;
                    const hasImageError = imageErrors.has(itemKey);
                    // For posts: use image_url
                    // For reels: prefer thumbnail_url, fallback to video_url if thumbnail is missing
                    const imageUrl = item.type === 'post' 
                      ? item.image_url 
                      : (item.thumbnail_url || item.video_url);
                    
                    // Handle image error
                    const handleImageError = () => {
                      setImageErrors((prev) => new Set([...prev, itemKey]));
                    };
                    
                    return (
                      <MotionBox
                        key={itemKey}
                        variants={itemVariants}
                        transition={{ delay: Math.min(index * 0.03, 0.2) }}
                        sx={{
                          gridColumn: isBigBlock ? 'span 2' : 'span 1',
                          gridRow: isBigBlock ? 'span 2' : 'span 1',
                          position: 'relative',
                          overflow: 'hidden',
                          // STRICT GEOMETRY: Force 1:1 aspect ratio on container
                          aspectRatio: '1 / 1',
                          // Remove minHeight - aspectRatio handles sizing
                          width: '100%',
                          cursor: 'pointer',
                          '@media (hover: hover) and (pointer: fine)': {
                            '&:hover': {
                              '& .explore-image-overlay': {
                                opacity: 1,
                              },
                              '& .explore-image': {
                                transform: item.type === 'reel' ? 'scale(1.02)' : 'scale(1.05)',
                              },
                              // Pause video on hover for better UX
                              '& video': {
                                '&:not([data-playing="true"])': {
                                  opacity: 0.8,
                                },
                              },
                            },
                          },
                        }}
                        onClick={(e) => {
                          // Don't open modal if clicking on video (video handles its own click)
                          if (item.type === 'reel' && e.target.tagName === 'VIDEO') {
                            return;
                          }
                          // Fix: Use PostModal instead of navigation
                          setSelectedPost(item);
                        }}
                      >
                        {/* Image Container - STRICT OVERFLOW CONTROL */}
                        <Box
                          sx={{
                            width: '100%',
                            height: '100%',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                            overflow: 'hidden',
                          }}
                        >
                          {item.type === 'reel' && item.video_url ? (
                            // Reel with video - show video element with autoplay
                            <>
                              <Box
                                component="video"
                                data-video-id={itemKey}
                                ref={(el) => {
                                  if (el) {
                                    videoRefs.current[itemKey] = el;
                                  } else {
                                    delete videoRefs.current[itemKey];
                                  }
                                }}
                                src={`${BACKEND_URL}${item.video_url}`}
                                muted
                                loop
                                playsInline
                                preload="metadata"
                                className="explore-image"
                                onError={handleImageError}
                                onPlay={() => {
                                  setPlayingVideos((prev) => new Set([...prev, itemKey]));
                                }}
                                onPause={() => {
                                  setPlayingVideos((prev) => {
                                    const next = new Set(prev);
                                    next.delete(itemKey);
                                    return next;
                                  });
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const video = e.currentTarget;
                                  if (video.paused) {
                                    video.play();
                                  } else {
                                    video.pause();
                                  }
                                }}
                                sx={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  objectPosition: 'center',
                                  display: 'block',
                                  transition: 'transform 0.3s ease-out',
                                }}
                              />
                              {/* Play overlay when paused */}
                              {!playingVideos.has(itemKey) && (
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
                                    bgcolor: 'rgba(0, 0, 0, 0.3)',
                                    pointerEvents: 'none',
                                  }}
                                >
                                  <Box
                                    sx={{
                                      width: 48,
                                      height: 48,
                                      borderRadius: '50%',
                                      bgcolor: (theme) => alpha(theme.palette.common.white, 0.9),
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                                    }}
                                  >
                                    <PlayIcon sx={{ fontSize: 24, color: 'secondary.main' }} />
                                  </Box>
                                </Box>
                              )}
                            </>
                          ) : !hasImageError && imageUrl ? (
                            // Post or reel with thumbnail - show image
                            <Box
                              component="img"
                              className="explore-image"
                              src={`${BACKEND_URL}${imageUrl}`}
                              alt={item.caption || `${item.type} image`}
                              loading={index < 6 ? 'eager' : 'lazy'}
                              onError={handleImageError}
                              sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center',
                                display: 'block',
                                transition: 'transform 0.3s ease-out',
                              }}
                            />
                          ) : (
                            // Placeholder for broken/missing images
                            <Box
                              sx={{
                                width: '100%',
                                height: '100%',
                                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 1,
                                p: 2,
                              }}
                            >
                              <Box
                                sx={{
                                  width: 48,
                                  height: 48,
                                  borderRadius: '50%',
                                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.2),
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <GridIcon sx={{ fontSize: 24, color: 'primary.main' }} />
                              </Box>
                              <Typography 
                                variant="caption" 
                                color="text.secondary"
                                sx={{ textAlign: 'center', fontSize: '0.7rem' }}
                              >
                                {item.type === 'reel' ? 'Reel' : 'Post'}
                              </Typography>
                            </Box>
                          )}
                          
                          {/* Hover Overlay with Stats */}
                          <Box
                            className="explore-image-overlay"
                            sx={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              bgcolor: (theme) => alpha(theme.palette.common.black, 0.4),
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: 3,
                              opacity: 0,
                              transition: 'opacity 0.2s ease-out',
                            }}
                          >
                            <Stack direction="row" spacing={3} alignItems="center">
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <FavoriteIcon sx={{ color: 'white', fontSize: 20 }} />
                                <Typography variant="body2" sx={{ color: 'white', fontWeight: 600 }}>
                                  {item.likes_count || 0}
                                </Typography>
                              </Stack>
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <CommentIcon sx={{ color: 'white', fontSize: 20 }} />
                                <Typography variant="body2" sx={{ color: 'white', fontWeight: 600 }}>
                                  {item.comments_count || 0}
                                </Typography>
                              </Stack>
                            </Stack>
                          </Box>
                        </Box>
                      </MotionBox>
                    );
                  })}
                </Box>
              )}

              {/* Infinite scroll trigger */}
              {shouldShowInfiniteScroll && (
                <Box
                  ref={observerTarget}
                  sx={{
                    py: 4,
                    textAlign: 'center',
                  }}
                >
                  {isFetchingNextPage && (
                    <CircularProgress size={32} />
                  )}
                </Box>
              )}
            </MotionBox>
          ) : (
            /* Users Tab */
            <MotionBox
              key="users-tab"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              sx={{
                maxWidth: 600,
                mx: 'auto',
                px: { xs: 2, sm: 0 },
              }}
            >
              {!searchQuery ? (
                /* Empty state - prompt to search */
                <Box
                  sx={{
                    textAlign: 'center',
                    py: { xs: 6, sm: 8 },
                  }}
                >
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 3,
                    }}
                  >
                    <PersonIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Find People
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 300, mx: 'auto' }}>
                    Search for users by their username or name to discover new creators
                  </Typography>
                  <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" useFlexGap>
                    {['photographers', 'artists', 'creators'].map((term) => (
                      <Chip
                        key={term}
                        label={term}
                        variant="outlined"
                        size="small"
                        onClick={() => setSearchQuery(term)}
                        sx={{
                          cursor: 'pointer',
                          '&:hover': {
                            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                            borderColor: 'primary.main',
                          },
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              ) : isSearchingUsers ? (
                /* Loading state */
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <CircularProgress size={40} />
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                    Searching users...
                  </Typography>
                </Box>
              ) : userSearchError ? (
                /* Error state */
                <EmptyState
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                  }
                  title="Search Failed"
                  description={userSearchError}
                  actionLabel="Try Again"
                  onAction={() => setSearchQuery(searchQuery)}
                />
              ) : userSearchResults.length === 0 ? (
                /* No results */
                <Box
                  sx={{
                    textAlign: 'center',
                    py: { xs: 6, sm: 8 },
                  }}
                >
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      bgcolor: (theme) => alpha(theme.palette.text.disabled, 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    <PersonIcon sx={{ fontSize: 32, color: 'text.disabled' }} />
                  </Box>
                  <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                    No users found
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Try a different search term
                  </Typography>
                </Box>
              ) : (
                /* User Results List */
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Found <strong>{userSearchResults.length}</strong> user{userSearchResults.length !== 1 ? 's' : ''}
                  </Typography>

                  <Stack spacing={1.5}>
                    {userSearchResults.map((user, index) => (
                      <MotionBox
                        key={user.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                        onClick={() => navigate(`/profile/${user.username}`)}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: { xs: 1.5, sm: 2 },
                          p: { xs: 1.5, sm: 2 },
                          borderRadius: 2,
                          bgcolor: (theme) => alpha(theme.palette.background.paper, 0.6),
                          backdropFilter: { xs: 'none', sm: 'blur(10px)' },
                          border: (theme) => `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            bgcolor: 'background.paper',
                            transform: 'translateX(4px)',
                            boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.common.black, 0.1)}`,
                          },
                          '&:active': {
                            transform: 'scale(0.98)',
                          },
                        }}
                      >
                        <Avatar
                          src={user.profile_picture}
                          alt={user.username}
                          sx={{
                            width: { xs: 48, sm: 56 },
                            height: { xs: 48, sm: 56 },
                            border: (theme) => `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                            background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.secondary.light} 100%)`,
                          }}
                        >
                          {!user.profile_picture && user.username?.charAt(0).toUpperCase()}
                        </Avatar>

                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Typography
                              variant="body1"
                              sx={{
                                fontWeight: 600,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              @{user.username}
                            </Typography>
                            {user.is_verified && (
                              <VerifiedIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                            )}
                          </Box>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {user.full_name || 'D.E.M.N User'}
                          </Typography>
                          <Stack direction="row" spacing={1.5} sx={{ mt: 0.5 }}>
                            <Typography variant="caption" color="text.disabled">
                              {user.posts_count || 0} posts
                            </Typography>
                            <Typography variant="caption" color="text.disabled">
                              {user.followers_count || 0} followers
                            </Typography>
                          </Stack>
                        </Box>

                        <Button
                          component={RouterLink}
                          to={`/profile/${user.username}`}
                          variant={user.is_following ? "outlined" : "contained"}
                          size="small"
                          onClick={(e) => e.stopPropagation()}
                          sx={{
                            minWidth: { xs: 70, sm: 80 },
                            fontSize: { xs: '0.7rem', sm: '0.75rem' },
                            fontWeight: 600,
                            borderRadius: 2,
                            textTransform: 'none',
                            px: { xs: 1.5, sm: 2 },
                            py: { xs: 0.5, sm: 0.75 },
                            ...(!user.is_following && {
                              background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                              boxShadow: (theme) => `0 2px 8px ${alpha(theme.palette.primary.main, 0.3)}`,
                            }),
                          }}
                        >
                          {user.is_following ? 'Following' : 'View'}
                        </Button>
                      </MotionBox>
                    ))}
                  </Stack>
                </Box>
              )}
            </MotionBox>
          )}
        </AnimatePresence>
      </Box>

      {/* Post Modal for viewing clicked posts */}
      {selectedPost && (
        <PostModal
          isOpen={!!selectedPost}
          onClose={() => setSelectedPost(null)}
          item={selectedPost}
          isPost={selectedPost.type === 'post'}
        />
      )}
    </Box>
  );
};

export default Explore;
