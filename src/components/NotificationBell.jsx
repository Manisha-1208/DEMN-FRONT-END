/**
 * ═══════════════════════════════════════════════════════════
 * WORKFLOWS IN THIS FILE:
 *
 *  1. SSE FLOW: Step 1/3 → sseManager.connect() - Create EventSource connection to notification stream
 *  2. SSE FLOW: Step 2/3 → handleSSEMessage() - Parse notifications, update state, show snackbar
 *  3. SSE FLOW: Step 3/3 → Cleanup - Disconnect EventSource on unmount
 *  4. STATE FLOW → Update React Query cache for real-time content updates (likes/comments)
 * ═══════════════════════════════════════════════════════════
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Badge,
  IconButton,
  Popover,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Typography,
  Box,
  CircularProgress,
  Button,
  styled,
  Snackbar,
  Alert,
  useTheme,
  useMediaQuery,
  Portal,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Favorite as FavoriteIcon,
  Comment as CommentIcon,
  PersonAdd as PersonAddIcon,
} from '@mui/icons-material';
import { notificationsAPI, BACKEND_URL, API_URL } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useQueryClient } from '@tanstack/react-query';

// ─── SSE FLOW: Singleton Manager ─── Module-level SSE connection manager (survives HMR and Strict Mode)
const sseManager = {
  eventSource: null,
  subscribers: new Set(),

  // ─── SSE FLOW: Step 1/3 ─── Create EventSource connection to notification stream (token in query param)
  connect(token, onMessage, onOpen) {
    this.subscribers.add(onMessage);

    if (this.eventSource && this.eventSource.readyState !== EventSource.CLOSED) {
      if (import.meta.env.DEV) {
        console.log('[SSE] Reusing existing connection');
      }
      return;
    }

    this.eventSource = new EventSource(
      `${API_URL}/notifications/stream?token=${encodeURIComponent(token)}`
    );

    this.eventSource.onopen = () => {
      if (import.meta.env.DEV) {
        console.log('[SSE] Connected to notification stream');
      }
      onOpen?.();
    };

    this.eventSource.onmessage = (event) => {
      this.subscribers.forEach(cb => cb(event));
    };

    this.eventSource.onerror = (error) => {
      if (this.eventSource?.readyState === EventSource.CLOSED) return;
      if (import.meta.env.DEV) {
        console.error('[SSE] Connection error:', error);
      }
    };
  },

  disconnect(onMessage) {
    this.subscribers.delete(onMessage);

    if (this.subscribers.size === 0 && this.eventSource) {
      if (import.meta.env.DEV) {
        console.log('[SSE] Disconnecting (no subscribers)');
      }
      this.eventSource.close();
      this.eventSource = null;
    }
  }
};

const StyledBadge = styled(Badge)(() => ({
  '& .MuiBadge-badge': {
    animation: 'pulse 2s ease-in-out infinite',
    willChange: 'transform', // GPU acceleration - prevent repaints
  },
  '@keyframes pulse': {
    '0%, 100%': {
      transform: 'scale(1)',
    },
    '50%': {
      transform: 'scale(1.1)',
    },
  },
}));

const NotificationPopover = styled(Popover)(({ theme }) => ({
  '& .MuiPaper-root': {
    width: '380px',
    maxWidth: 'calc(100vw - 32px)',
    maxHeight: '480px',
    overflow: 'hidden',
    borderRadius: theme.spacing(2),
    boxShadow: theme.shadows[8],
    display: 'flex',
    flexDirection: 'column',
    [theme.breakpoints.down('sm')]: {
      width: 'calc(100vw - 32px)',
      maxHeight: '70vh',
    },
  },
}));

const NotificationItem = styled(ListItem, {
  shouldForwardProp: (prop) => prop !== 'unread',
})(({ theme, unread }) => ({
  backgroundColor: unread ? `${theme.palette.primary.main}08` : 'transparent',
  borderBottom: `1px solid ${theme.palette.divider}`,
  '&:hover': {
    backgroundColor: unread ? `${theme.palette.primary.main}15` : theme.palette.action.hover,
  },
  '&:last-child': {
    borderBottom: 'none',
  },
  cursor: 'pointer',
  transition: 'background-color 200ms',
}));

const NotificationBell = () => {
  const { isAuthenticated } = useAuth();
  const theme = useTheme();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isDark = theme.palette.mode === 'dark';
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(null);

  // Track seen notification IDs to prevent duplicate count increments
  const seenNotificationIds = useRef(new Set());

  // Throttle cache updates using RAF to prevent jittering
  const cacheUpdateRafId = useRef(null);
  const pendingCacheUpdates = useRef(new Map());

  const open = Boolean(anchorEl);

  // Immediate cache update function (called by throttled wrapper)
  const performCacheUpdate = useCallback((contentId, contentType, likes_count, comments_count) => {
    queryClient.setQueryData(['feed'], (oldData) => {
      if (!oldData?.pages) return oldData;

      let hasAnyChanges = false;
      const newPages = oldData.pages.map((page) => {
        if (!page.feed) return page;

        let pageHasChanges = false;
        const newFeed = page.feed.map((item) => {
          if (item.id === contentId && item.type === contentType) {
            pageHasChanges = true;
            return {
              ...item,
              likes_count: likes_count !== null && likes_count !== undefined ? likes_count : item.likes_count,
              comments_count: comments_count !== null && comments_count !== undefined ? comments_count : item.comments_count,
            };
          }
          return item;
        });

        if (pageHasChanges) {
          hasAnyChanges = true;
          return { ...page, feed: newFeed };
        }
        return page;
      });

      return hasAnyChanges ? { ...oldData, pages: newPages } : oldData;
    });

    queryClient.setQueryData(['explore'], (oldData) => {
      if (!oldData?.pages) return oldData;

      let hasAnyChanges = false;
      const newPages = oldData.pages.map((page) => {
        if (!page.explore) return page;

        let pageHasChanges = false;
        const newExplore = page.explore.map((item) => {
          if (item.id === contentId && item.type === contentType) {
            pageHasChanges = true;
            return {
              ...item,
              likes_count: likes_count !== null && likes_count !== undefined ? likes_count : item.likes_count,
              comments_count: comments_count !== null && comments_count !== undefined ? comments_count : item.comments_count,
            };
          }
          return item;
        });

        if (pageHasChanges) {
          hasAnyChanges = true;
          return { ...page, explore: newExplore };
        }
        return page;
      });

      return hasAnyChanges ? { ...oldData, pages: newPages } : oldData;
    });

    queryClient.setQueriesData({ queryKey: ['posts'] }, (oldData) => {
      if (!oldData?.pages) return oldData;

      let hasAnyChanges = false;
      const newPages = oldData.pages.map((page) => {
        if (!page?.posts) return page;

        let pageHasChanges = false;
        const newPosts = page.posts.map((item) => {
          if (item?.id === contentId && contentType === 'post') {
            pageHasChanges = true;
            return {
              ...item,
              likes_count: likes_count !== null && likes_count !== undefined ? likes_count : item.likes_count,
              comments_count: comments_count !== null && comments_count !== undefined ? comments_count : item.comments_count,
            };
          }
          return item;
        });

        if (pageHasChanges) {
          hasAnyChanges = true;
          return { ...page, posts: newPosts };
        }
        return page;
      });

      return hasAnyChanges ? { ...oldData, pages: newPages } : oldData;
    });

    queryClient.setQueriesData({ queryKey: ['reels'] }, (oldData) => {
      if (!oldData?.pages) return oldData;

      let hasAnyChanges = false;
      const newPages = oldData.pages.map((page) => {
        if (!page?.reels) return page;

        let pageHasChanges = false;
        const newReels = page.reels.map((item) => {
          if (item?.id === contentId && contentType === 'reel') {
            pageHasChanges = true;
            return {
              ...item,
              likes_count: likes_count !== null && likes_count !== undefined ? likes_count : item.likes_count,
              comments_count: comments_count !== null && comments_count !== undefined ? comments_count : item.comments_count,
            };
          }
          return item;
        });

        if (pageHasChanges) {
          hasAnyChanges = true;
          return { ...page, reels: newReels };
        }
        return page;
      });

      return hasAnyChanges ? { ...oldData, pages: newPages } : oldData;
    });
  }, [queryClient]);

  // Throttled wrapper using requestAnimationFrame - batches rapid cache updates
  const updateContentCaches = useCallback((contentId, contentType, likes_count, comments_count) => {
    // Store pending update
    const key = `${contentType}_${contentId}`;
    pendingCacheUpdates.current.set(key, { contentId, contentType, likes_count, comments_count });

    // Cancel existing RAF if any
    if (cacheUpdateRafId.current !== null) {
      return; // Already scheduled
    }

    // Schedule update for next animation frame (60fps)
    cacheUpdateRafId.current = requestAnimationFrame(() => {
      cacheUpdateRafId.current = null;

      // Process all pending updates in batch
      pendingCacheUpdates.current.forEach(({ contentId, contentType, likes_count, comments_count }) => {
        performCacheUpdate(contentId, contentType, likes_count, comments_count);
      });

      // Clear pending updates
      pendingCacheUpdates.current.clear();
    });
  }, [performCacheUpdate]);

  // Cleanup RAF on unmount
  useEffect(() => {
    return () => {
      if (cacheUpdateRafId.current !== null) {
        cancelAnimationFrame(cacheUpdateRafId.current);
      }
    };
  }, []);

  // ─── SSE FLOW: Step 2/3 ─── Parse SSE messages, handle notifications and silent content updates
  const handleSSEMessage = useCallback((event) => {
    try {
      const data = JSON.parse(event.data);

      if (data.type === 'connected') {
        if (import.meta.env.DEV) {
          console.log('[SSE]', data.message);
        }
        return;
      }

      // ─── STATE FLOW: Silent Update ─── Update React Query cache for real-time likes/comments (no notification UI)
      if (data.type === '_content_update' && data.content_update) {
        const { likes_count, comments_count } = data.content_update;
        const contentId = data.post_id || data.reel_id;
        const contentType = data.post_id ? 'post' : 'reel';

        if (import.meta.env.DEV) {
          console.log('[SSE] 🔄 Silent content update (unlike/delete):', {
            contentType,
            contentId,
            likes_count,
            comments_count,
          });
        }

        updateContentCaches(contentId, contentType, likes_count, comments_count);
        return;
      }

      if (import.meta.env.DEV) {
        console.log('[SSE] New notification:', data);
        if (data.created_at) {
          const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
          const testDate = new Date(data.created_at.endsWith('Z') ? data.created_at : data.created_at + 'Z');
          console.log('[SSE] Notification timestamp (UTC):', data.created_at);
          console.log('[SSE] User timezone:', userTZ);
          console.log('[SSE] Parsed date (Local):', testDate.toLocaleString(), '| UTC:', testDate.toUTCString());
          console.log('[SSE] Current time (Local):', new Date().toLocaleString(), '| UTC:', new Date().toUTCString());
        }
      }

      // ─── STATE FLOW: Content Update ─── Update React Query cache with real-time likes/comments from notification
      if (data.content_update) {
        const { likes_count, comments_count } = data.content_update;
        const contentId = data.post_id || data.reel_id;
        const contentType = data.post_id ? 'post' : 'reel';

        if (import.meta.env.DEV) {
          console.log('[SSE] 🔄 Updating content counts in real-time:', {
            contentType,
            contentId,
            likes_count,
            comments_count,
          });
        }

        updateContentCaches(contentId, contentType, likes_count, comments_count);
      }

      // ─── STATE FLOW: Deduplication ─── Prevent duplicate notifications using ref (O(1) lookup)
      if (seenNotificationIds.current.has(data.id)) {
        setNotifications(prev =>
          prev.map(n => n.id === data.id ? { ...n, ...data, is_read: false } : n)
        );
        return;
      }

      seenNotificationIds.current.add(data.id);

      setNotifications(prev => [data, ...prev].slice(0, 20));

      setUnreadCount(prev => prev + 1);

      setCurrentNotification(data);
      setSnackbarOpen(true);

    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('[SSE] Error parsing notification:', error);
      }
    }
  }, [updateContentCaches]);

  useEffect(() => {
    if (!isAuthenticated) return;

    fetchUnreadCount();

    const token = localStorage.getItem('token');
    if (!token) return;

    sseManager.connect(token, handleSSEMessage);

    return () => {
      sseManager.disconnect(handleSSEMessage);
    };
  }, [isAuthenticated, handleSSEMessage]);

  useEffect(() => {
    if (open && isAuthenticated) {
      fetchNotifications();
    }
  }, [open, isAuthenticated]);

  const fetchUnreadCount = async () => {
    try {
      const response = await notificationsAPI.getUnreadCount();
      setUnreadCount(response.data.unread_count);
    } catch (error) {
      console.error('Failed to fetch unread count:', error);
    }
  };

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const response = await notificationsAPI.getNotifications(1, 20, true);
      const freshNotifications = response.data.notifications ?? [];

      setNotifications((prev) => {
        // Merge server-side unread notifications with any in-memory notifications
        // that may have been added via SSE while the fetch was in flight.
        const mergedById = new Map();

        // Start with existing notifications (including those from SSE)
        prev.forEach((notif) => {
          mergedById.set(notif.id, notif);
        });

        // Upsert fresh unread notifications from the server
        // ─── TIMESTAMP PRIORITY ─── Prefer SSE notifications (fresh timestamps) over API-fetched ones (may be stale)
        freshNotifications.forEach((notif) => {
          const existing = mergedById.get(notif.id);
          if (existing) {
            // If we already have this notification from SSE, prefer the SSE version (has fresher timestamp)
            // Only update if the API version is actually newer (shouldn't happen, but be safe)
            const parseUTC = (ts) => {
              if (!ts) return 0;
              const normalized = ts.endsWith('Z') ? ts : ts + 'Z';
              return new Date(normalized).getTime();
            };
            const existingTime = parseUTC(existing.created_at);
            const apiTime = parseUTC(notif.created_at);
            if (apiTime > existingTime) {
              mergedById.set(notif.id, notif);
            }
            // Otherwise keep the existing (SSE) version
          } else {
            mergedById.set(notif.id, notif);
          }
          // Keep seenNotificationIds in sync without dropping local entries
          seenNotificationIds.current.add(notif.id);
        });

        // Sort by created_at (newest first) and cap to 20 items
        const mergedList = Array.from(mergedById.values()).sort((a, b) => {
          // ─── TIMEZONE CONVERSION ─── Parse UTC timestamps for sorting in IST context
          const parseTimestamp = (ts) => {
            if (!ts) return 0;
            const normalized = ts.endsWith('Z') ? ts : ts + 'Z';
            const date = new Date(normalized);
            return isNaN(date.getTime()) ? 0 : date.getTime();
          };
          const aTime = parseTimestamp(a.created_at);
          const bTime = parseTimestamp(b.created_at);
          return bTime - aTime;
        });

      return mergedList.slice(0, 20);
      });
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = useCallback(async (notificationId) => {
    try {
      await notificationsAPI.markAsRead(notificationId);
      // Remove from seen tracking
      seenNotificationIds.current.delete(notificationId);
      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  }, []);

  const markAllAsRead = async () => {
    try {
      await notificationsAPI.markAllAsRead();
      // Clear all tracking
      seenNotificationIds.current.clear();
      setNotifications([]);
      setUnreadCount(0);
    } catch (error) {
      console.error('Failed to mark all as read:', error);
    }
  };

  const getNotificationText = (notification) => {
    const actor = notification.actor?.username || 'Someone';

    switch (notification.type) {
      case 'follow':
        return `${actor} started following you`;
      case 'like':
        return `${actor} liked your ${notification.post_id ? 'post' : 'reel'}`;
      case 'comment':
        return `${actor} commented: "${notification.comment_text?.substring(0, 30)}${notification.comment_text?.length > 30 ? '...' : ''}"`;
      default:
        return `${actor} interacted with you`;
    }
  };

  const getNotificationSeverity = (type) => {
    switch (type) {
      case 'follow':
        return 'info';
      case 'like':
        return 'error';
      case 'comment':
        return 'success';
      default:
        return 'info';
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

  const getNotificationLink = (notification) => {
    if (notification.type === 'follow') {
      return `/profile/${notification.actor?.username}`;
    }
    if (notification.post_id || notification.reel_id) {
      return `/feed`;
    }
    return '#';
  };

  const getNotificationIcon = useCallback((type) => {
    const iconSize = isMobile ? '1.125rem' : isTablet ? '1.1875rem' : '1.25rem';
    const iconSx = { fontSize: iconSize };
    switch (type) {
      case 'follow':
        return <PersonAddIcon sx={iconSx} />;
      case 'like':
        return <FavoriteIcon sx={iconSx} />;
      case 'comment':
        return <CommentIcon sx={iconSx} />;
      default:
        return <NotificationsIcon sx={iconSx} />;
    }
  }, [isMobile, isTablet]);

  const formatTime = useCallback((timestamp) => {
    // ─── TIMEZONE CONVERSION ─── Parse UTC timestamp and auto-convert to user's local timezone
    if (!timestamp) return 'N/A';

    let date;
    try {
      if (typeof timestamp === 'string') {
        // Backend sends UTC timestamps with 'Z' suffix (e.g., "2024-12-01T12:00:00Z")
        // JavaScript automatically converts UTC to user's local timezone
        if (timestamp.endsWith('Z')) {
          date = new Date(timestamp);
        } else if (timestamp.includes('T')) {
          // ISO format without timezone indicator - assume UTC and add 'Z'
          date = new Date(timestamp + 'Z');
        } else {
          date = new Date(timestamp);
        }
      } else if (timestamp instanceof Date) {
        date = timestamp;
      } else {
        return 'N/A';
      }

      // Validate the parsed date
      if (isNaN(date.getTime())) {
        if (import.meta.env.DEV) {
          console.warn('[NotificationBell] Invalid timestamp:', timestamp);
        }
        return 'N/A';
      }

      // Get current time (in user's local timezone)
      const now = new Date();

      // Calculate difference in milliseconds
      const diffMs = now.getTime() - date.getTime();

      // Debug logging - show user's local timezone and UTC
      if (import.meta.env.DEV) {
        const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
        console.log('[formatTime] Input timestamp (UTC):', timestamp);
        console.log('[formatTime] User timezone:', userTZ);
        console.log('[formatTime] Parsed date (Local):', date.toLocaleString(), '| UTC:', date.toUTCString());
        console.log('[formatTime] Current time (Local):', now.toLocaleString(), '| UTC:', now.toUTCString());
        console.log('[formatTime] Difference:', Math.floor(diffMs / 1000), 'seconds |', Math.floor(diffMs / 60000), 'mins |', Math.floor(diffMs / 3600000), 'hours');
      }

      // Handle negative differences (future dates)
      if (diffMs < 0) {
        if (import.meta.env.DEV) {
          console.warn('[NotificationBell] Future timestamp detected:', timestamp);
        }
        return 'Just now';
      }

      const diffSecs = Math.floor(diffMs / 1000);
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffSecs < 60) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays < 7) return `${diffDays}d ago`;

      // For older dates, show formatted date in user's local timezone
      return date.toLocaleDateString(undefined, {
        day: 'numeric',
        month: 'short',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
      });
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('[NotificationBell] Error formatting timestamp:', timestamp, error);
      }
      return 'N/A';
    }
  }, []);

  const handleOpen = useCallback((event) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handleNotificationClick = useCallback((notification) => {
    if (!notification.is_read) {
      markAsRead(notification.id);
    }
    handleClose();
  }, [handleClose, markAsRead]);

  if (!isAuthenticated) return null;

  return (
    <>
      <IconButton
        aria-label="notifications"
        onClick={handleOpen}
        sx={{
          position: 'relative',
          transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <StyledBadge
          badgeContent={unreadCount > 99 ? '99+' : unreadCount}
          color="primary"
          invisible={unreadCount === 0}
          max={99}
        >
          <NotificationsIcon />
        </StyledBadge>
      </IconButton>

      <NotificationPopover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              p: 2,
              borderBottom: 1,
              borderColor: 'divider',
              flexShrink: 0,
            }}
          >
            <Typography variant="h6" fontWeight={700}>
              Notifications
            </Typography>
            {unreadCount > 0 && (
              <Button
                variant="text"
                size="small"
                onClick={markAllAsRead}
                sx={{ fontSize: '0.875rem' }}
              >
                Mark all read
              </Button>
            )}
          </Box>

          <List
            sx={{
              flex: 1,
              minHeight: 0,
              maxHeight: '400px',
              overflowY: 'auto',
              p: 0,
              '&::-webkit-scrollbar': {
                width: '6px',
              },
              '&::-webkit-scrollbar-track': {
                background: 'transparent',
              },
              '&::-webkit-scrollbar-thumb': {
                background: 'rgba(0, 0, 0, 0.2)',
                borderRadius: '4px',
                '&:hover': {
                  background: 'rgba(0, 0, 0, 0.3)',
                },
              },
            }}
          >
            {loading ? (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  py: 8,
                }}
              >
                <CircularProgress size={32} />
                <Typography variant="body2" color="text.secondary">
                  Loading...
                </Typography>
              </Box>
            ) : notifications.length === 0 ? (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  py: 8,
                  px: 3,
                }}
              >
                <NotificationsIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                <Typography variant="body1" color="text.secondary">
                  No notifications yet
                </Typography>
              </Box>
            ) : (
              notifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  unread={!notification.is_read}
                  component={Link}
                  to={getNotificationLink(notification)}
                  onClick={() => handleNotificationClick(notification)}
                  sx={{ textDecoration: 'none' }}
                >
                  <ListItemAvatar>
                    <Badge
                      overlap="circular"
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                      badgeContent={
                        <Avatar
                          sx={{
                            width: 20,
                            height: 20,
                            bgcolor: notification.type === 'follow' ? 'primary.main' :
                              notification.type === 'like' ? 'error.main' :
                                'secondary.main',
                            border: '2px solid',
                            borderColor: 'background.paper',
                          }}
                        >
                          {getNotificationIcon(notification.type)}
                        </Avatar>
                      }
                    >
                      <Avatar
                        src={
                          notification.actor?.profile_picture
                            ? `${BACKEND_URL}${notification.actor.profile_picture}`
                            : undefined
                        }
                        alt={notification.actor?.username}
                      >
                        {notification.actor?.username?.charAt(0).toUpperCase() || '?'}
                      </Avatar>
                    </Badge>
                  </ListItemAvatar>

                  <ListItemText
                    primary={
                      <Typography variant="body2" sx={{ color: 'text.primary' }}>
                        {getNotificationText(notification)}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="caption" color="text.secondary">
                        {formatTime(notification.created_at)}
                      </Typography>
                    }
                  />

                  {!notification.is_read && (
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        bgcolor: 'primary.main',
                        flexShrink: 0,
                        ml: 1,
                      }}
                    />
                  )}
                </NotificationItem>
              ))
            )}
          </List>
        </Box>
      </NotificationPopover>

      <Portal>
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={5000}
          onClose={handleSnackbarClose}
          anchorOrigin={{
            vertical: isMobile ? 'top' : 'bottom',
            horizontal: 'right'
          }}
          sx={{
            position: 'fixed !important',
            zIndex: '99999 !important',
            top: isMobile ? '16px !important' : 'auto !important',
            bottom: isMobile ? 'auto !important' : '24px !important',
            left: isMobile ? '16px !important' : 'auto !important',
            right: isMobile ? '16px !important' : '24px !important',
          }}
        >
          {currentNotification && (
            <Alert
              onClose={handleSnackbarClose}
              severity={getNotificationSeverity(currentNotification.type)}
              variant="filled"
              icon={getNotificationIcon(currentNotification.type)}
              sx={{
                minWidth: { xs: 'calc(100vw - 32px)', sm: '300px', md: '320px' },
                maxWidth: { xs: 'calc(100vw - 32px)', sm: '380px', md: '400px' },
                borderRadius: '12px',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: isDark
                  ? '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  : '0 8px 32px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
                padding: { xs: '10px 14px', sm: '12px 16px' },
                fontSize: { xs: '0.8125rem', sm: '0.875rem' },
                fontWeight: 500,
                lineHeight: 1.5,
                letterSpacing: '0.01em',
                border: isDark
                  ? '1px solid rgba(255, 255, 255, 0.08)'
                  : '1px solid rgba(255, 255, 255, 0.3)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '& .MuiAlert-icon': {
                  padding: '4px 0',
                  marginRight: { xs: '10px', sm: '12px' },
                  opacity: 0.95,
                },
                '& .MuiAlert-action': {
                  '& .MuiIconButton-root': {
                    color: 'inherit',
                    opacity: 0.8,
                    '&:hover': {
                      opacity: 1,
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  },
                },
                '@media (hover: hover)': {
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: isDark
                      ? '0 12px 40px rgba(0, 0, 0, 0.5)'
                      : '0 12px 40px rgba(0, 0, 0, 0.18)',
                  },
                },
                '&:active': {
                  transform: 'scale(0.98)',
                },
                ...(currentNotification.type === 'follow' && {
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(2, 136, 209, 0.95) 0%, rgba(1, 87, 155, 0.95) 100%)'
                    : 'linear-gradient(135deg, rgba(2, 136, 209, 0.92) 0%, rgba(3, 155, 229, 0.92) 100%)',
                  '& .MuiAlert-icon, & .MuiAlert-message': {
                    color: '#fff',
                  },
                }),
                ...(currentNotification.type === 'like' && {
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(211, 47, 47, 0.95) 0%, rgba(183, 28, 28, 0.95) 100%)'
                    : 'linear-gradient(135deg, rgba(211, 47, 47, 0.92) 0%, rgba(229, 57, 53, 0.92) 100%)',
                  '& .MuiAlert-icon, & .MuiAlert-message': {
                    color: '#fff',
                  },
                }),
                ...(currentNotification.type === 'comment' && {
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(46, 125, 50, 0.95) 0%, rgba(27, 94, 32, 0.95) 100%)'
                    : 'linear-gradient(135deg, rgba(46, 125, 50, 0.92) 0%, rgba(56, 142, 60, 0.92) 100%)',
                  '& .MuiAlert-icon, & .MuiAlert-message': {
                    color: '#fff',
                  },
                }),
              }}
              onClick={() => {
                const link = getNotificationLink(currentNotification);
                if (link && link !== '#') {
                  navigate(link);
                }
                handleSnackbarClose();
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <Box
                  component="span"
                  sx={{
                    flex: 1,
                    wordBreak: 'break-word',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {getNotificationText(currentNotification)}
                </Box>
                <Box component="span" sx={{ fontSize: '0.875rem', opacity: 0.9, fontWeight: 600 }}>
                  →
                </Box>
              </Box>
            </Alert>
          )}
        </Snackbar>
      </Portal>
    </>
  );
};

export default NotificationBell;