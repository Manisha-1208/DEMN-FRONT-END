import { useState, useEffect, useCallback, useRef, memo } from 'react';
import PropTypes from 'prop-types';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  Avatar,
  IconButton,
  Chip,
  Stack,
  Link,
  keyframes,
  alpha,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  HelpOutline as HelpOutlineIcon,
} from '@mui/icons-material';
import { postsAPI, reelsAPI, BACKEND_URL } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { useQueryClient } from '@tanstack/react-query';
import { Spinner } from './feedback';
import { mobileCommentStyles } from './mobile';

// Animations
const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const COMMENTS_PER_PAGE = 20;

// Desktop styles
const desktopStyles = {
  header: { px: 3, py: 2 },
  headerTitle: { fontSize: '1.125rem' },
  commentsList: { px: 1 },
  commentItem: { gap: 2, py: 2.5, px: 2 },
  avatar: { width: 40, height: 40, fontSize: '0.875rem' },
  username: { fontSize: '0.9375rem' },
  date: { fontSize: '0.75rem' },
  commentText: { fontSize: '0.9375rem', lineHeight: 1.6 },
  inputForm: { p: 2.5 },
  suggestionsBox: { mb: 2 },
  suggestionChip: { height: 32, fontSize: '0.8125rem' },
  inputAvatar: { width: 36, height: 36, fontSize: '0.875rem' },
  textField: { fontSize: '1rem' },
  submitButton: { px: 3 },
  emptyState: { py: 8, iconSize: 48 },
};

const CommentSection = ({ contentId, type, initialCommentsCount = 0 }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const styles = isMobile ? mobileCommentStyles : desktopStyles;

  const { user } = useAuth();
  const { showSnackbar } = useNotifications();
  const queryClient = useQueryClient();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [totalComments, setTotalComments] = useState(initialCommentsCount);
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const pollTimerRef = useRef(null);
  const suggestionsFetchedRef = useRef(false);
  const loadingSuggestionsRef = useRef(false);

  const isPost = type === 'post';
  const api = isPost ? postsAPI : reelsAPI;

  const clearPollTimer = useCallback(() => {
    if (pollTimerRef.current) {
      clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }, []);

  const getFallbackSuggestions = useCallback(() => {
    if (type === 'post') {
      return [
        'Beautiful capture! 📸✨',
        'Kya baat hai! 👌💯',
        'Loved it! ❤️🙌',
      ];
    }
    return [
      'Amazing reel! 🔥😍',
      'Dil jeet liya! 🥰🙌',
      'Too good! ✨💯',
    ];
  }, [type]);

  // Fetch comments
  const loadComments = useCallback(async (targetPage = 1, { append = false } = {}) => {
    const useInitialLoader = targetPage === 1 && !append;
    if (useInitialLoader) {
      setLoading(true);
    } else {
      setIsLoadingMore(true);
    }

    try {
      const response = await api.getComments(contentId, targetPage, COMMENTS_PER_PAGE);
      const {
        comments: fetchedComments = [],
        total = 0,
        pages = 1,
        current_page: currentPage = targetPage,
      } = response.data || {};

      setTotalComments(total);
      setPagination({ currentPage, totalPages: pages || 1 });

      setComments((prev) => {
        if (!append || targetPage === 1) {
          return fetchedComments;
        }

        const existingIds = new Set(prev.map((comment) => comment.id));
        const deduped = fetchedComments.filter((comment) => !existingIds.has(comment.id));
        return [...prev, ...deduped];
      });
    } catch (err) {
      console.error('Failed to fetch comments:', err);
      showSnackbar('Failed to load comments', 'error');
    } finally {
      if (useInitialLoader) {
        setLoading(false);
      } else {
        setIsLoadingMore(false);
      }
    }
  }, [api, contentId, showSnackbar]);

  // Fetch AI comment suggestions - with deduplication
  const fetchSuggestions = useCallback(
    async (force = false) => {
      if (!user) return;
      if (
        !force &&
        (suggestionsFetchedRef.current || loadingSuggestionsRef.current)
      ) {
        return;
      }

      let keepWaiting = false;

      try {
        setLoadingSuggestions(true);
        console.log(`🤖 Fetching AI comment suggestions for ${type} ${contentId}...`);
        const response = await api.getCommentSuggestions(contentId);
        const data = response?.data ?? {};
        const suggestionList = Array.isArray(data.suggestions) ? data.suggestions : null;

        if (data.status === 'ready' || (!data.status && suggestionList)) {
          clearPollTimer();
          setSuggestions(suggestionList || getFallbackSuggestions());
          suggestionsFetchedRef.current = true;
          console.log('✅ AI suggestions ready');
          return;
        }

        if (data.status === 'processing') {
          keepWaiting = true;
          suggestionsFetchedRef.current = false;
          if (suggestionList?.length) {
            setSuggestions(suggestionList);
          }
          const pollDelayMs = Math.min(
            10000,
            Math.max(1000, ((data.poll_after_seconds ?? 3) * 1000)),
          );
          clearPollTimer();
          pollTimerRef.current = setTimeout(() => {
            fetchSuggestions(true);
          }, pollDelayMs);
          console.log(`⏳ AI suggestions processing... retrying in ${pollDelayMs}ms`);
          return;
        }

        // Unexpected payload - fall back gracefully
        clearPollTimer();
        setSuggestions(suggestionList || getFallbackSuggestions());
        suggestionsFetchedRef.current = true;
        console.warn('⚠️ AI suggestions response missing status, using available data');
      } catch (err) {
        clearPollTimer();
        console.error('❌ Failed to fetch AI comment suggestions:', err);
        console.error('Error details:', err.response || err.message);

        if (err.response?.status === 404) {
          console.error('🚨 Backend endpoint not found! Please restart the backend server.');
          showSnackbar('AI suggestions unavailable. Please restart the server.', 'error');
        }

        setSuggestions(getFallbackSuggestions());
        suggestionsFetchedRef.current = true;
      } finally {
        if (!keepWaiting) {
          setLoadingSuggestions(false);
        }
      }
    },
    [
      user,
      type,
      contentId,
      api,
      showSnackbar,
      clearPollTimer,
      getFallbackSuggestions,
    ],
  );

  useEffect(() => {
    setComments([]);
    setPagination({ currentPage: 1, totalPages: 1 });
    setTotalComments(initialCommentsCount);
    loadComments(1);
    fetchSuggestions();
  }, [contentId, type, initialCommentsCount, loadComments, fetchSuggestions]);

  useEffect(() => {
    clearPollTimer();
    setSuggestions([]);
    suggestionsFetchedRef.current = false;
    return () => {
      clearPollTimer();
    };
  }, [contentId, clearPollTimer]);

  // Initialize totalComments from initialCommentsCount only on mount (before fresh fetch completes)
  // Do NOT sync after mount to avoid overwriting fresh fetch results with stale props
  const hasMoreComments = pagination.currentPage < pagination.totalPages;

  const handleLoadMoreComments = useCallback(() => {
    if (!hasMoreComments || isLoadingMore) return;
    loadComments(pagination.currentPage + 1, { append: true });
  }, [hasMoreComments, isLoadingMore, loadComments, pagination.currentPage]);

  // Add comment
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) {
      showSnackbar('Please enter a comment', 'error');
      return;
    }

    if (commentText.length > 8000) {
      showSnackbar('Comment must be 8000 characters or less', 'error');
      return;
    }

    setSubmitting(true);
    const newCommentText = commentText.trim();
    const originalComments = comments;
    const originalCount = totalComments;
    const newCount = originalCount + 1;

    // Optimistic update - add comment to UI immediately
    const optimisticComment = {
      id: `temp-${Date.now()}`,
      text: newCommentText,
      author: user,
      created_at: new Date().toISOString(),
    };
    setComments([optimisticComment, ...comments]);
    setTotalComments(newCount);
    setPagination((prev) => ({
      currentPage: prev.currentPage,
      totalPages: Math.max(prev.totalPages, Math.ceil(newCount / COMMENTS_PER_PAGE)),
    }));

    // Update feed cache optimistically with structural sharing (prevents unnecessary re-renders)
    queryClient.setQueryData(['feed'], (oldData) => {
      if (!oldData?.pages) return oldData;

      let hasChanges = false;
      const newPages = oldData.pages.map((page) => {
        if (!page.feed) return page;

        const newFeed = page.feed.map((item) => {
          if (item.id === contentId && item.type === type) {
            hasChanges = true;
            return { ...item, comments_count: newCount };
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
            return { ...item, comments_count: newCount };
          }
          return item;
        });

        return hasChanges && newExplore !== page.explore ? { ...page, explore: newExplore } : page;
      });

      return hasChanges ? { ...oldData, pages: newPages } : oldData;
    });

    try {
      const response = await api.addComment(contentId, newCommentText);

      // Replace optimistic comment with real one from backend
      setComments([response.data.comment, ...originalComments]);
      setCommentText('');
      showSnackbar('Comment added!', 'success', { duration: 2000 });

      // Backend is updated, cache is already updated - no need to refetch
    } catch (err) {
      console.error('Failed to add comment:', err);

      // Rollback optimistic update
      setComments(originalComments);
      setTotalComments(originalCount);
      setCommentText(newCommentText); // Restore text so user can try again

      // Rollback cache with structural sharing
      queryClient.setQueryData(['feed'], (oldData) => {
        if (!oldData?.pages) return oldData;

        let hasChanges = false;
        const newPages = oldData.pages.map((page) => {
          if (!page.feed) return page;

          const newFeed = page.feed.map((item) => {
            if (item.id === contentId && item.type === type) {
              hasChanges = true;
              return { ...item, comments_count: originalCount };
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
              return { ...item, comments_count: originalCount };
            }
            return item;
          });

          return hasChanges && newExplore !== page.explore ? { ...page, explore: newExplore } : page;
        });

        return hasChanges ? { ...oldData, pages: newPages } : oldData;
      });

      // Check if it's a content moderation error (AI detected policy violation)
      if (err.response && [400, 500, 503].includes(err.response.status)) {
        const errorData = err.response.data;
        const modError = errorData.moderation_error || errorData;
        const violations = modError.violations || [];
        const violationText = violations.length > 0
          ? `Violations: ${violations.join(', ')}`
          : '';
        const errorMessage = modError.message || errorData.error || 'AI detected policy violation in your comment';
        showSnackbar(
          violationText ? `${errorMessage}. ${violationText}` : errorMessage,
          'error',
          { duration: 6000 }
        );
      } else {
        showSnackbar(err.response?.data?.error || 'Failed to add comment', 'error');
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Delete comment
  const handleDelete = async (commentId) => {
    if (deletingId) return;

    setDeletingId(commentId);
    const originalComments = comments;
    const originalCount = totalComments;
    const newCount = originalCount - 1;

    // Optimistic update - remove comment from UI immediately
    const updatedComments = comments.filter(c => c.id !== commentId);
    setComments(updatedComments);
    setTotalComments(newCount);
    setPagination((prev) => ({
      currentPage: Math.min(prev.currentPage, Math.ceil(newCount / COMMENTS_PER_PAGE) || 1),
      totalPages: Math.max(1, Math.ceil(newCount / COMMENTS_PER_PAGE)),
    }));

    // Update feed cache optimistically with structural sharing (prevents unnecessary re-renders)
    queryClient.setQueryData(['feed'], (oldData) => {
      if (!oldData?.pages) return oldData;

      let hasChanges = false;
      const newPages = oldData.pages.map((page) => {
        if (!page.feed) return page;

        const newFeed = page.feed.map((item) => {
          if (item.id === contentId && item.type === type) {
            hasChanges = true;
            return { ...item, comments_count: newCount };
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
            return { ...item, comments_count: newCount };
          }
          return item;
        });

        return hasChanges && newExplore !== page.explore ? { ...page, explore: newExplore } : page;
      });

      return hasChanges ? { ...oldData, pages: newPages } : oldData;
    });

    try {
      await api.deleteComment(commentId);
      showSnackbar('Comment deleted', 'success', { duration: 2000 });
      // Backend is updated, cache is already updated - no need to refetch
    } catch (err) {
      console.error('Failed to delete comment:', err);
      showSnackbar(err.response?.data?.error || 'Failed to delete comment', 'error');

      // Rollback optimistic update
      setComments(originalComments);
      setTotalComments(originalCount);

      // Rollback cache with structural sharing
      queryClient.setQueryData(['feed'], (oldData) => {
        if (!oldData?.pages) return oldData;

        let hasChanges = false;
        const newPages = oldData.pages.map((page) => {
          if (!page.feed) return page;

          const newFeed = page.feed.map((item) => {
            if (item.id === contentId && item.type === type) {
              hasChanges = true;
              return { ...item, comments_count: originalCount };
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
              return { ...item, comments_count: originalCount };
            }
            return item;
          });

          return hasChanges && newExplore !== page.explore ? { ...page, explore: newExplore } : page;
        });

        return hasChanges ? { ...oldData, pages: newPages } : oldData;
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>
      {/* Header */}
      <Box
        sx={{
          ...styles.header,
          borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
          flexShrink: 0,
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary', m: 0, fontSize: styles.headerTitle.fontSize }}>
          Comments ({totalComments})
        </Typography>
      </Box>

      {/* Comments List */}
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', ...styles.commentsList }}>
        {loading && comments.length === 0 ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: styles.emptyState.py, px: 3, color: 'text.secondary' }}>
            <Spinner />
            <Typography variant="body2">Loading comments...</Typography>
          </Box>
        ) : comments.length === 0 ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, py: styles.emptyState.py, px: 3, color: 'text.disabled', textAlign: 'center' }}>
            <HelpOutlineIcon sx={{ fontSize: styles.emptyState.iconSize, opacity: 0.3 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.secondary', m: 0 }}>No comments yet</Typography>
            <Typography variant="caption">Be the first to comment!</Typography>
          </Box>
        ) : (
          <>
            {comments.map((comment) => (
              <Box
                key={comment.id}
                sx={{
                  display: 'flex',
                  ...styles.commentItem,
                  borderBottom: (theme) => `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                  '&:last-child': { borderBottom: 'none' },
                  transition: 'background 0.2s ease',
                  ...(!isMobile && { '&:hover': { bgcolor: 'action.hover' } }),
                }}
              >
                <Link component={RouterLink} to={`/profile/${comment.author.username}`} sx={{ textDecoration: 'none', flexShrink: 0 }}>
                  <Avatar
                    src={comment.author.profile_picture ? `${BACKEND_URL}${comment.author.profile_picture}` : undefined}
                    sx={{ ...styles.avatar, bgcolor: 'primary.main', color: 'white', fontWeight: 700 }}
                  >
                    {!comment.author.profile_picture && comment.author.username.charAt(0).toUpperCase()}
                  </Avatar>
                </Link>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.25 }}>
                    <Link
                      component={RouterLink}
                      to={`/profile/${comment.author.username}`}
                      sx={{ fontWeight: 600, color: 'text.primary', fontSize: styles.username.fontSize, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      {comment.author.username}
                    </Link>
                    <Typography variant="caption" sx={{ fontSize: styles.date.fontSize, color: 'text.disabled' }}>
                      {(() => {
                        // ─── TIMEZONE CONVERSION ─── Parse UTC timestamp and convert to user's local timezone
                        if (!comment.created_at) return 'N/A';
                        const normalizedTimestamp = comment.created_at.endsWith('Z') 
                          ? comment.created_at 
                          : comment.created_at.includes('T') 
                            ? `${comment.created_at}Z` 
                            : comment.created_at;
                        const date = new Date(normalizedTimestamp);
                        if (isNaN(date.getTime())) return 'N/A';
                        return date.toLocaleDateString(undefined, {
                          day: 'numeric',
                          month: 'short',
                          year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
                        });
                      })()}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ m: 0, color: 'text.primary', fontSize: styles.commentText.fontSize, lineHeight: styles.commentText.lineHeight, wordWrap: 'break-word' }}>
                    {comment.text}
                  </Typography>
                </Box>
                {user && user.id === comment.author.id && (
                  <IconButton
                    onClick={() => handleDelete(comment.id)}
                    disabled={deletingId === comment.id}
                    title="Delete comment"
                    size="small"
                    sx={{ alignSelf: 'flex-start', color: 'text.disabled', p: 0.5, '&:hover:not(:disabled)': { color: 'error.main' } }}
                  >
                    {deletingId === comment.id ? <Spinner size="sm" color="error" /> : <DeleteIcon sx={{ fontSize: 16 }} />}
                  </IconButton>
                )}
              </Box>
            ))}
            {hasMoreComments && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
                <Button variant="text" size="small" onClick={handleLoadMoreComments} disabled={isLoadingMore} sx={{ fontSize: '0.75rem' }}>
                  {isLoadingMore ? 'Loading...' : 'Load more'}
                </Button>
              </Box>
            )}
          </>
        )}
      </Box>

      {/* Input Form */}
      {user ? (
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ ...styles.inputForm, borderTop: (theme) => `1px solid ${theme.palette.divider}`, bgcolor: 'background.paper', flexShrink: 0 }}
        >
          {/* AI Suggestions */}
          {!commentText && (loadingSuggestions || suggestions.length > 0) && (
            <Box sx={styles.suggestionsBox}>
              {loadingSuggestions ? (
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <HelpOutlineIcon sx={{ fontSize: 14, color: 'primary.main', animation: `${pulse} 1.5s ease-in-out infinite` }} />
                  <Typography variant="caption" sx={{ color: 'primary.main', fontSize: '0.75rem' }}>AI thinking...</Typography>
                </Stack>
              ) : (
                <Stack direction="row" spacing={isMobile ? 0.5 : 1} flexWrap="wrap" useFlexGap alignItems="center">
                  <HelpOutlineIcon sx={{ fontSize: isMobile ? 14 : 16, color: 'text.secondary', mr: 0.5 }} />
                  {suggestions.map((suggestion, index) => (
                    <Chip
                      key={index}
                      label={suggestion}
                      onClick={() => setCommentText(suggestion)}
                      size="small"
                      sx={{ ...styles.suggestionChip, bgcolor: 'background.default', '&:hover': { bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1) } }}
                    />
                  ))}
                </Stack>
              )}
            </Box>
          )}

          {/* Input Row */}
          <Stack direction="row" spacing={isMobile ? 1 : 2} alignItems="center">
            <Avatar
              src={user.profile_picture ? `${BACKEND_URL}${user.profile_picture}` : undefined}
              sx={{ ...styles.inputAvatar, bgcolor: 'primary.main', flexShrink: 0 }}
            >
              {!user.profile_picture && user.username.charAt(0).toUpperCase()}
            </Avatar>
            <TextField
              fullWidth
              size="small"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              inputProps={{ maxLength: 8000 }}
              disabled={submitting}
              sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'background.default', fontSize: styles.textField.fontSize } }}
            />
            <Button
              type="submit"
              variant="contained"
              size="small"
              disabled={!commentText.trim() || submitting}
              sx={{ minWidth: 'auto', ...styles.submitButton, flexShrink: 0 }}
            >
              {submitting ? '...' : 'Post'}
            </Button>
          </Stack>
        </Box>
      ) : (
        <Box sx={{ p: 2, textAlign: 'center', color: 'text.secondary', fontSize: '0.8125rem', borderTop: (theme) => `1px solid ${theme.palette.divider}`, flexShrink: 0 }}>
          <Link component={RouterLink} to="/login" sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none' }}>Log in</Link>{' '}to comment
        </Box>
      )}
    </Box>
  );
};

CommentSection.propTypes = {
  contentId: PropTypes.number.isRequired,
  type: PropTypes.oneOf(['post', 'reel']).isRequired,
  initialCommentsCount: PropTypes.number,
};

export default memo(CommentSection);