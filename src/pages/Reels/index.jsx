/**
 * Reels Page
 * Full-screen vertical video experience with AI-powered fact-checking
 * 
 * Architecture:
 * - components/  - Modular UI components (ReelCard, NavigationControls, etc.)
 * - styles/      - Constants and theme configurations
 * - utils/       - Helper functions
 */
import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient, useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Chip, alpha, useTheme, useMediaQuery } from '@mui/material';
import { CheckCircle as CheckCircleIcon, Warning as WarningIcon } from '@mui/icons-material';
import { reelsAPI } from '../../services/api';
import { useNotifications } from '../../context/NotificationContext';
import useImmersiveNavToggle from '../../hooks/useImmersiveNavToggle';
import CommentsModal from '../../components/PostCard/CommentsModal';
import FactCheckModal from '../../components/PostCard/FactCheckModal';
import { EmptyState, SkeletonReels } from '../../components/feedback';

// Modular components
import {
    ReelCard,
    NavigationControls,
    ProgressIndicator,
    ReelCounter,
    SwipeHint,
    LoadingSpinner,
    ReelAIChat,
} from './components';

// Utils & Constants
// import { generateShareUrl, shareContent } from './utils/helpers';
import { GRADIENTS } from './styles/constants';

const MotionBox = motion.create(Box);

// Main Reels Page Component
const Reels = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const { showSnackbar } = useNotifications();
    const queryClient = useQueryClient();

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMuted, setIsMuted] = useState(true);
    const [isLiking, setIsLiking] = useState(false);
    const [showCommentsModal, setShowCommentsModal] = useState(false);
    const [showFactCheckModal, setShowFactCheckModal] = useState(false);
    const [showAIChat, setShowAIChat] = useState(false);
    const [selectedReel, setSelectedReel] = useState(null);
    const [swipeDirection, setSwipeDirection] = useState(null); // Track swipe for animation
    const [doubleTapLikeId, setDoubleTapLikeId] = useState(null); // Track double-tap heart animation
    const containerRef = useRef(null);
    const touchStartY = useRef(0);
    const touchStartTime = useRef(0);
    const swipeVelocity = useRef(0);
    const setNavbarVisibility = useImmersiveNavToggle({ initialState: true });

    // Throttle touch handling to prevent jittering
    const touchHandlingRafId = useRef(null);
    const pendingSwipeDirection = useRef(null);

    // Fetch reels using React Query
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetching,
        isFetchingNextPage,
        status,
        error,
        refetch,
    } = useInfiniteQuery({
        queryKey: ['reels'],
        queryFn: async ({ pageParam = 1 }) => {
            const response = await reelsAPI.getReels(pageParam);
            return response.data;
        },
        getNextPageParam: (lastPage, allPages) => {
            const reels = lastPage.reels || [];
            return reels.length === 12 ? allPages.length + 1 : undefined;
        },
        staleTime: 60000,
        gcTime: 300000,
        placeholderData: keepPreviousData,
    });

    // Flatten reels from all pages
    const reels = useMemo(() => {
        if (!data?.pages) return [];
        return data.pages.flatMap((page) => page.reels || []);
    }, [data]);

    // Set page title
    useEffect(() => {
        document.title = 'Reels | D.E.M.N';
    }, []);

    // Prevent body scroll/refresh bounce while reels are active
    useEffect(() => {
        const body = document.body;
        const html = document.documentElement;
        const previousBodyOverflow = body.style.overflow;
        const previousBodyOverscroll = body.style.overscrollBehavior;
        const previousHtmlOverscroll = html.style.overscrollBehavior;

        body.style.overflow = 'hidden';
        body.style.overscrollBehavior = 'none';
        html.style.overscrollBehavior = 'none';

        return () => {
            body.style.overflow = previousBodyOverflow;
            body.style.overscrollBehavior = previousBodyOverscroll;
            html.style.overscrollBehavior = previousHtmlOverscroll;

            // Cleanup RAF on unmount
            if (touchHandlingRafId.current !== null) {
                cancelAnimationFrame(touchHandlingRafId.current);
            }
        };
    }, []);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowDown' || e.key === 'j') {
                e.preventDefault();
                handleNextReel();
            } else if (e.key === 'ArrowUp' || e.key === 'k') {
                e.preventDefault();
                handlePrevReel();
            } else if (e.key === 'm') {
                setIsMuted((prev) => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentIndex, reels.length]);

    // Touch handling for swipe with velocity detection
    const handleTouchStart = (e) => {
        touchStartY.current = e.touches[0].clientY;
        touchStartTime.current = Date.now();
    };

    const handleTouchMove = (e) => {
        if (e.cancelable) {
            e.preventDefault();
        }
    };

    const handleTouchEnd = (e) => {
        const touchEndY = e.changedTouches[0].clientY;
        const touchEndTime = Date.now();
        const diff = touchStartY.current - touchEndY;
        const timeDiff = touchEndTime - touchStartTime.current;

        // Calculate velocity (pixels per millisecond)
        const velocity = Math.abs(diff) / timeDiff;
        swipeVelocity.current = velocity;

        // Lower threshold for fast swipes (velocity > 0.5), normal threshold otherwise
        const threshold = velocity > 0.5 ? 30 : 50;

        if (Math.abs(diff) > threshold) {
            // Throttle swipe handling using RAF to prevent jittering
            if (touchHandlingRafId.current !== null) {
                return; // Already processing a swipe
            }

            const direction = diff > 0 ? 'up' : 'down';
            pendingSwipeDirection.current = direction;

            touchHandlingRafId.current = requestAnimationFrame(() => {
                touchHandlingRafId.current = null;

                // Batch state updates
                setSwipeDirection(pendingSwipeDirection.current);

                if (pendingSwipeDirection.current === 'up') {
                    handleNextReel();
                } else {
                    handlePrevReel();
                }

                // Reset direction after animation
                setTimeout(() => setSwipeDirection(null), 300);

                // Haptic feedback if available
                if (navigator.vibrate) {
                    navigator.vibrate(10);
                }

                pendingSwipeDirection.current = null;
            });
        }
    };

    const handleNextReel = useCallback(() => {
        if (currentIndex < reels.length - 1) {
            setCurrentIndex((prev) => prev + 1);
            setNavbarVisibility(false);

            // Prefetch next page when near end
            if (currentIndex >= reels.length - 3 && hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        }
    }, [currentIndex, reels.length, hasNextPage, isFetchingNextPage, fetchNextPage, setNavbarVisibility]);

    const handlePrevReel = useCallback(() => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
            setNavbarVisibility(true);
        }
    }, [currentIndex, setNavbarVisibility]);

    const handleLike = useCallback(async (reel) => {
        if (isLiking) return;
        setIsLiking(true);

        // Haptic feedback on like
        if (navigator.vibrate) {
            navigator.vibrate(15);
        }

        const originalLiked = reel.is_liked;
        const originalCount = reel.likes_count;

        // Optimistic update
        queryClient.setQueryData(['reels'], (oldData) => {
            if (!oldData?.pages) return oldData;
            return {
                ...oldData,
                pages: oldData.pages.map((page) => ({
                    ...page,
                    reels: (page.reels || []).map((r) =>
                        r.id === reel.id
                            ? { ...r, is_liked: !originalLiked, likes_count: originalLiked ? originalCount - 1 : originalCount + 1 }
                            : r
                    ),
                })),
            };
        });

        try {
            if (originalLiked) {
                await reelsAPI.unlikeReel(reel.id);
            } else {
                await reelsAPI.likeReel(reel.id);
                showSnackbar('Liked! ❤️', 'success', { duration: 1500 });
            }
        } catch (err) {
            console.error('Failed to like:', err);
            // Rollback
            queryClient.setQueryData(['reels'], (oldData) => {
                if (!oldData?.pages) return oldData;
                return {
                    ...oldData,
                    pages: oldData.pages.map((page) => ({
                        ...page,
                        reels: (page.reels || []).map((r) =>
                            r.id === reel.id ? { ...r, is_liked: originalLiked, likes_count: originalCount } : r
                        ),
                    })),
                };
            });
            showSnackbar('Failed to like reel', 'error');
        } finally {
            setIsLiking(false);
        }
    }, [isLiking, queryClient, showSnackbar]);

    // Double-tap to like handler with heart animation and haptic feedback
    const handleDoubleTapLike = useCallback((reel) => {
        // Show heart animation
        setDoubleTapLikeId(reel.id);

        // Haptic feedback - heart pattern
        if (navigator.vibrate) {
            navigator.vibrate([50, 30, 50]);
        }

        // Only trigger like if not already liked to avoid accidental unlikes
        if (!reel.is_liked) {
            handleLike(reel);
        }

        // Clear heart animation after delay
        setTimeout(() => setDoubleTapLikeId(null), 900);
    }, [handleLike]);

    const handleComment = useCallback((reel) => {
        setSelectedReel(reel);
        setShowCommentsModal(true);
    }, []);

    const handleShare = useCallback(async (reel) => {
        const shareUrl = `${window.location.origin}/reel/${reel.id}`;
        try {
            if (navigator.share) {
                await navigator.share({
                    title: `Check out this reel by ${reel.author?.username}`,
                    url: shareUrl,
                });
            } else {
                await navigator.clipboard.writeText(shareUrl);
                showSnackbar('Link copied to clipboard!', 'success', { duration: 2000 });
            }
        } catch (err) {
            console.error('Failed to share:', err);
        }
    }, [showSnackbar]);

    const handleNavigateToProfile = useCallback((username) => {
        if (username) {
            navigate(`/profile/${username}`);
        }
    }, [navigate]);

    const handleFactCheck = useCallback((reel) => {
        setSelectedReel(reel);
        setShowFactCheckModal(true);
    }, []);

    const handleOpenChat = useCallback((reel) => {
        setSelectedReel(reel);
        setShowAIChat(true);
    }, []);

    // Render verification badge for FactCheckModal
    const renderVerificationBadge = useCallback((status) => {
        const badges = {
            verified: { text: 'Verified', color: 'success', icon: <CheckCircleIcon sx={{ fontSize: 14 }} /> },
            disputed: { text: 'Disputed', color: 'error', icon: <WarningIcon sx={{ fontSize: 14 }} /> },
            unverified: { text: 'Unverified', color: 'default', icon: null },
            pending: { text: 'Pending', color: 'default', icon: null },
        };

        const badge = badges[status] || badges.unverified;
        return (
            <Chip
                label={badge.text}
                size="small"
                icon={badge.icon}
                color={badge.color}
                sx={{
                    height: 24,
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'capitalize',
                    '& .MuiChip-icon': {
                        fontSize: 14,
                        marginLeft: 0.5,
                    },
                }}
            />
        );
    }, []);

    // Loading state
    if (status === 'pending' || (isFetching && reels.length === 0)) {
        return <SkeletonReels />;
    }

    // Error state
    if (status === 'error') {
        return (
            <Box
                sx={{
                    height: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'background.default',
                    p: 3,
                }}
            >
                <EmptyState
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                        </svg>
                    }
                    title="Couldn't Load Reels"
                    description={error?.message || 'Something went wrong'}
                    actionLabel="Try Again"
                    onAction={() => refetch()}
                />
            </Box>
        );
    }

    // Empty state
    if (reels.length === 0) {
        return (
            <Box
                sx={{
                    height: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'background.default',
                    p: 3,
                }}
            >
                <EmptyState
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                        </svg>
                    }
                    title="No Reels Yet"
                    description="Be the first to create amazing AI-powered content!"
                    actionLabel="Create Reel"
                    actionLink="/create/reel"
                />
            </Box>
        );
    }

    const currentReel = reels[currentIndex];

    return (
        <>
            {/* Main Container */}
            <Box
                ref={containerRef}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: { xs: 0, lg: 80 },
                    right: 0,
                    // Keep in sync with navbar offset vars so we never expose a white strip
                    bottom: {
                        xs: 'calc(var(--app-mobile-bottom-offset, 0px) + env(safe-area-inset-bottom))',
                        md: 0,
                    },
                    bgcolor: 'black',
                    zIndex: 999, // Below mobile nav (1100) but high enough
                    overflow: 'hidden',
                    touchAction: 'none',
                    overscrollBehavior: 'none',
                }}
            >
                {/* Animated AI Background */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: GRADIENTS.aiBackground(theme, alpha),
                        pointerEvents: 'none',
                        zIndex: 1,
                    }}
                />

                {/* Current Reel */}
                <AnimatePresence mode="wait" initial={false}>
                    <MotionBox
                        key={currentReel?.id}
                        initial={{
                            opacity: 0,
                            y: swipeDirection === 'up' ? '100%' : swipeDirection === 'down' ? '-100%' : 0,
                            scale: 0.95,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: swipeDirection === 'up' ? '-100%' : swipeDirection === 'down' ? '100%' : 0,
                            scale: 0.95,
                        }}
                        transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 30,
                            mass: 0.8,
                        }}
                        sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            zIndex: 2,
                            willChange: 'transform, opacity', // GPU acceleration for smooth animations
                        }}
                    >
                        <ReelCard
                            reel={currentReel}
                            isActive={true}
                            isMuted={isMuted}
                            onToggleMute={() => setIsMuted((prev) => !prev)}
                            onLike={handleLike}
                            onComment={handleComment}
                            onShare={handleShare}
                            onFactCheck={handleFactCheck}
                            onNavigateToProfile={handleNavigateToProfile}
                            onOpenChat={handleOpenChat}
                            isLiking={isLiking}
                            onDoubleTap={handleDoubleTapLike}
                            showDoubleTapHeart={doubleTapLikeId === currentReel?.id}
                        />
                    </MotionBox>
                </AnimatePresence>

                {/* Navigation Controls - Desktop & Mobile */}
                <NavigationControls
                    onPrev={handlePrevReel}
                    onNext={handleNextReel}
                    canGoPrev={currentIndex > 0}
                    canGoNext={currentIndex < reels.length - 1 || hasNextPage}
                    visible={!isMobile && Boolean(currentReel)}
                    isMobile={isMobile}
                />

                {/* Progress Indicator */}
                <ProgressIndicator
                    totalItems={reels.length}
                    currentIndex={currentIndex}
                    onSelect={setCurrentIndex}
                />

                {/* Reel Counter */}
                <ReelCounter
                    current={currentIndex + 1}
                    total={reels.length}
                    hasMore={hasNextPage}
                />

                {/* Loading indicator for next page */}
                <LoadingSpinner show={isFetchingNextPage} />

                {/* Mobile Swipe Hint */}
                <SwipeHint show={isMobile && currentIndex === 0} />
            </Box>

            {/* Comments Modal */}
            {selectedReel && (
                <CommentsModal
                    open={showCommentsModal}
                    onClose={() => {
                        setShowCommentsModal(false);
                        setSelectedReel(null);
                    }}
                    contentId={selectedReel.id}
                    type="reel"
                    initialCommentsCount={selectedReel.comments_count}
                />
            )}

            {/* Fact Check Modal */}
            {selectedReel && (
                <FactCheckModal
                    isOpen={showFactCheckModal}
                    onClose={() => {
                        setShowFactCheckModal(false);
                        setSelectedReel(null);
                    }}
                    factCheck={selectedReel.fact_check}
                    renderVerificationBadge={renderVerificationBadge}
                />
            )}

            {/* AI Chat Panel */}
            <ReelAIChat
                open={showAIChat}
                onClose={() => {
                    setShowAIChat(false);
                    // Don't null selectedReel immediately to prevent flash
                    setTimeout(() => {
                        if (!showCommentsModal && !showFactCheckModal) {
                            setSelectedReel(null);
                        }
                    }, 300);
                }}
                reel={selectedReel}
            />
        </>
    );
};

export default Reels;
