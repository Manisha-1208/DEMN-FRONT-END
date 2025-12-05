/**
 * ═══════════════════════════════════════════════════════════
 * WORKFLOWS IN THIS FILE:
 *
 *  1. SSE FLOW: Step 1/3 → startSSE() - Initialize ProcessingSSEClient, connect to SSE stream
 *  2. SSE FLOW: Step 2/3 → Event handlers - Update notification state on progress/complete/error
 *  3. SSE FLOW: Step 3/3 → Cleanup - Disconnect SSE clients on unmount
 *  4. STATE FLOW → Manage notification state, snackbar queue, SSE client refs
 * ═══════════════════════════════════════════════════════════
 */

import { createContext, useContext, useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Snackbar, Alert, Box, useTheme, useMediaQuery, Portal, Slide } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import WarningIcon from '@mui/icons-material/Warning';
import InfoIcon from '@mui/icons-material/Info';
import ProcessingSSEClient from '../utils/processingSSE';

const NotificationContext = createContext();

/**
 * Throttle callback using requestAnimationFrame for smooth 60fps updates
 * Prevents excessive re-renders from rapid SSE updates
 */
function useThrottledCallback(callback, deps) {
  const rafIdRef = useRef(null);
  const lastCallTimeRef = useRef(0);
  const pendingArgsRef = useRef(null);

  const throttledCallback = useCallback((...args) => {
    // Store the latest arguments
    pendingArgsRef.current = args;

    // If already scheduled, skip
    if (rafIdRef.current !== null) return;

    const now = performance.now();
    const timeSinceLastCall = now - lastCallTimeRef.current;

    // Throttle to max 60fps (16.67ms between updates)
    if (timeSinceLastCall >= 16) {
      lastCallTimeRef.current = now;
      callback(...args);
    } else {
      // Schedule for next animation frame
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        lastCallTimeRef.current = performance.now();
        if (pendingArgsRef.current) {
          callback(...pendingArgsRef.current);
          pendingArgsRef.current = null;
        }
      });
    }
  }, deps);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  return throttledCallback;
}

/**
 * Debounce callback for mobile notifications
 * Prevents notification spam by delaying execution
 */
function useDebouncedCallback(callback, delay, deps) {
  const timeoutRef = useRef(null);

  const debouncedCallback = useCallback((...args) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  }, deps);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return debouncedCallback;
}

// Slide transition for mobile snackbars (slide down from top)
function SlideDownTransition(props) {
  return <Slide {...props} direction="down" />;
}

// Slide transition for desktop snackbars (slide left from right)
function SlideLeftTransition(props) {
  return <Slide {...props} direction="left" />;
}

export function NotificationProvider({ children }) {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [notifications, setNotifications] = useState([]);
  const sseClientsRef = useRef({});
  const [snackbarQueue, setSnackbarQueue] = useState([]);
  const [currentSnackbar, setCurrentSnackbar] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [mobileNotification, setMobileNotification] = useState(null);

  // Batch state updates for SSE progress to prevent jittering
  const pendingProgressUpdate = useRef(null);
  const pendingNotificationUpdates = useRef(new Map());

  /**
   * Throttled progress update - Max 60fps to prevent jittering
   * Batches progress and processing state into single update
   */
  const updateProgress = useCallback((progress) => {
    setIsProcessing(true);
    setProcessingProgress(progress);
  }, []);

  const throttledProgressUpdate = useThrottledCallback(updateProgress, [updateProgress]);

  /**
   * Throttled notification update - Batches multiple notification updates
   */
  const updateNotificationsThrottled = useCallback((contentId, updates) => {
    setNotifications(prev => {
      const updated = prev.map(notif => {
        if (notif.id === contentId) {
          return { ...notif, ...updates };
        }
        return notif;
      });
      return updated;
    });
  }, []);

  const throttledNotificationUpdate = useThrottledCallback(updateNotificationsThrottled, [updateNotificationsThrottled]);

  /**
   * Debounced mobile notification setter - Prevents spam
   */
  const setMobileNotificationDebounced = useDebouncedCallback(
    (notification) => setMobileNotification(notification),
    50,
    []
  );

  /**
   * Show snackbar notification
   */
  const showSnackbar = useCallback((message, severity = 'info', options = {}) => {
    console.log('[NotificationContext] showSnackbar called:', { message, severity, options });

    const snackbar = {
      id: Date.now(),
      message,
      severity,
      duration: options.duration || 5000,
      onClick: options.onClick,
      clickable: !!options.onClick,
      ...options
    };

    // On mobile, show simple notifications via bottom nav animation only
    // Only show snackbar for actionable notifications (with onClick) or critical ones
    if (isMobile && !options.onClick && !options.forceSnackbar) {
      console.log('[NotificationContext] Mobile: Using bottom nav animation instead of snackbar');

      // Trigger mobile notification animation (debounced to prevent spam)
      setMobileNotificationDebounced({ severity, message });

      // Auto-clear after duration
      setTimeout(() => {
        setMobileNotification(null);
      }, snackbar.duration);

      return;
    }

    console.log('[NotificationContext] Adding to snackbar queue:', snackbar);
    setSnackbarQueue(prev => {
      const newQueue = [...prev, snackbar];
      console.log('[NotificationContext] Snackbar queue updated:', newQueue.length, 'items');
      return newQueue;
    });
  }, [isMobile, setMobileNotificationDebounced]);

  // Process snackbar queue
  useEffect(() => {
    if (snackbarQueue.length > 0 && !currentSnackbar) {
      const nextSnackbar = snackbarQueue[0];
      console.log('[NotificationContext] Processing snackbar queue, showing:', nextSnackbar);
      setCurrentSnackbar(nextSnackbar);
      setSnackbarQueue(prev => prev.slice(1));
    }
  }, [snackbarQueue, currentSnackbar]);

  const handleSnackbarClose = useCallback((event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setCurrentSnackbar(null);
  }, []);

  // ─── SSE FLOW: Step 1/3 ─── Initialize ProcessingSSEClient, connect to processing status stream
  const startSSE = useCallback((postId, reelId) => {
    const contentType = postId ? 'post' : 'reel';
    const contentId = postId || reelId;
    const token = localStorage.getItem('token');

    console.log(`[NotificationContext] startSSE called:`, {
      postId,
      reelId,
      contentType,
      contentId,
      hasToken: !!token
    });

    if (!token) {
      console.error('[NotificationContext] No auth token found');
      return;
    }

    if (sseClientsRef.current[contentId]) {
      console.log('[NotificationContext] SSE already exists for', contentType, contentId);
      return;
    }

    console.log('[NotificationContext] Starting SSE for', contentType, contentId);

    const client = new ProcessingSSEClient(contentType, contentId, token);

    // ─── SSE FLOW: Step 2/3 ─── Handle progress updates, update notification state
    // Using throttled callbacks to prevent jittering from rapid SSE updates
    client.on('update', (data) => {
      console.log(`[NotificationContext] SSE Update for ${contentType} ${contentId}:`, {
        progress: data.progress,
        message: data.message,
        step: data.step,
        status: data.processing_status,
        verificationStatus: data.verification_status
      });

      // Update processing state and progress (throttled to 60fps)
      if (data.progress !== undefined) {
        throttledProgressUpdate(data.progress);
      }

      // Batch notification updates to prevent excessive re-renders
      const updates = {
        progress: data.progress !== undefined ? data.progress : undefined,
        message: data.message,
        step: data.step,
        processing_status: data.processing_status,
        verification_status: data.verification_status,
        reason: data.reason,
        violations: data.violations
      };

      // Remove undefined values to avoid overwriting with undefined
      Object.keys(updates).forEach(key => updates[key] === undefined && delete updates[key]);

      // Use throttled update to batch rapid SSE updates
      throttledNotificationUpdate(contentId, updates);
    });

    // ─── SSE FLOW: Completion Handler ─── Handle processing complete, show snackbar, dispatch feed refresh event
    client.on('complete', (data) => {
      console.log(`[NotificationContext] Processing complete for ${contentType} ${contentId}`, {
        processing_status: data.processing_status,
        verification_status: data.verification_status,
        message: data.message
      });

      // Update to 100% progress before clearing
      setProcessingProgress(100);

      // Keep notification visible at 100% for a moment before removing
      setNotifications(prev =>
        prev.map(notif =>
          notif.id === contentId
            ? { ...notif, progress: 100, message: data.message || 'Complete!' }
            : notif
        )
      );

      // Remove after a short delay to let user see 100%
      setTimeout(() => {
        setNotifications(prev =>
          prev.filter(notif => notif.id !== contentId)
        );
        // Clear processing state after animation
        setIsProcessing(false);
        setProcessingProgress(0);
      }, 800);

      // Show toast notification based on status
      if (data.processing_status === 'complete') {
        const path = contentType === 'post' ? `/fact-check/post/${contentId}` : `/fact-check/reel/${contentId}`;

        console.log(`[NotificationContext] Showing completion snackbar for ${contentType} ${contentId}`, {
          path,
          verification_status: data.verification_status
        });

        // Clean up stored data if this is factual content (not personal)
        // Factual content requires user action in fact-check dashboard
        if (data.verification_status && data.verification_status !== 'not_applicable') {
          const storageKey = `pending_${contentType}_${contentId}`;
          sessionStorage.removeItem(storageKey);
        }

        // Dispatch custom event to trigger feed refresh (only for personal content)
        // Pass contentId and contentType for instant feed updates
        window.dispatchEvent(new CustomEvent('content-processing-complete', {
          detail: {
            contentId: contentId,
            contentType: contentType,
            status: data.processing_status,
            verificationStatus: data.verification_status
          }
        }));

        // Show success snackbar notification
        console.log(`[NotificationContext] Calling showSnackbar for ${contentType} ${contentId}`);
        showSnackbar(
          `Your ${contentType} is ready! Click to view report`,
          'success',
          {
            duration: 8000,
            onClick: () => {
              console.log(`[NotificationContext] Snackbar clicked, navigating to ${path}`);
              navigate(path);
            }
          }
        );
        console.log(`[NotificationContext] showSnackbar called successfully for ${contentType} ${contentId}`);
      } else if (data.processing_status === 'error') {
        showSnackbar(
          data.message || 'Processing failed. Please try again.',
          'error',
          { duration: 5000 }
        );
      } else if (data.processing_status === 'rejected') {
        // Show rejection reason if available
        let rejectionMessage = data.message || 'Content was rejected during moderation.';
        if (data.reason) {
          rejectionMessage = data.reason;
        } else if (data.violations && data.violations.length > 0) {
          rejectionMessage = `Violations: ${data.violations.join(', ')}`;
        }
        showSnackbar(
          rejectionMessage,
          'warning',
          { duration: 8000 }
        );
      }

      client.disconnect();
      delete sseClientsRef.current[contentId];
    });

    // ─── SSE FLOW: Error Handler ─── Handle connection errors, show warning snackbar, cleanup
    client.on('error', (error) => {
      console.error('[NotificationContext] SSE error for', contentType, contentId, error);

      setNotifications(prev =>
        prev.filter(notif => notif.id !== contentId)
      );

      // Clear processing state on error
      setIsProcessing(false);
      setProcessingProgress(0);

      showSnackbar(
        'Connection lost. Processing continues in background.',
        'warning',
        { duration: 5000 }
      );

      client.disconnect();
      delete sseClientsRef.current[contentId];
    });

    client.connect();

    sseClientsRef.current[contentId] = client;
  }, [navigate, showSnackbar, throttledProgressUpdate, throttledNotificationUpdate]);

  /**
   * Remove notification
   */
  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));

    // Disconnect SSE if exists
    if (sseClientsRef.current[id]) {
      sseClientsRef.current[id].disconnect();
      delete sseClientsRef.current[id];
    }
  }, []);

  /**
   * Add a new notification
   */
  const addNotification = useCallback((notif) => {
    const id = notif.id || notif.postId || notif.reelId || Date.now();

    const notification = {
      id,
      type: notif.type, // 'success' | 'error' | 'processing' | 'info'
      message: notif.message,
      progress: notif.progress || 0,
      persistent: notif.persistent || false, // Don't auto-dismiss if true
      postId: notif.postId,
      reelId: notif.reelId,
      contentType: notif.postId ? 'post' : 'reel',
      timestamp: new Date(),
      action: notif.action // Optional callback function
    };

    setNotifications(prev => {
      // Check if notification already exists
      const existing = prev.find(n => n.id === id);
      if (existing) {
        // Update existing notification
        return prev.map(n => n.id === id ? { ...n, ...notification } : n);
      }
      // Add new notification
      return [...prev, notification];
    });

    // Auto-dismiss non-persistent notifications
    if (!notif.persistent && notif.duration) {
      setTimeout(() => {
        removeNotification(id);
      }, notif.duration);
    }

    // If processing notification, start SSE
    if (notif.type === 'processing' && (notif.postId || notif.reelId)) {
      startSSE(notif.postId, notif.reelId);
    }

    return id;
  }, [removeNotification, startSSE]);

  /**
   * Update existing notification
   */
  const updateNotification = useCallback((id, updates) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, ...updates } : notif
      )
    );
  }, []);

  // ─── SSE FLOW: Step 3/3 ─── Cleanup: Disconnect all SSE clients on component unmount
  useEffect(() => {
    const clientsSnapshot = sseClientsRef.current;
    return () => {
      console.log('[NotificationContext] Cleaning up SSE clients');
      Object.values(clientsSnapshot).forEach(client => client.disconnect());
    };
  }, []);

  const value = useMemo(() => ({
    notifications,
    addNotification,
    removeNotification,
    updateNotification,
    showSnackbar,
    isProcessing,
    processingProgress,
    mobileNotification
  }), [notifications, addNotification, removeNotification, updateNotification, showSnackbar, isProcessing, processingProgress, mobileNotification]);

  // Memoize icon size to prevent recreation - smaller for mobile
  const iconSize = useMemo(() =>
    isMobile ? '0.9375rem' : isTablet ? '1.0625rem' : '1.125rem',
    [isMobile, isTablet]
  );

  // Memoize icon getter function
  const getSnackbarIcon = useCallback((severity) => {
    switch (severity) {
      case 'success':
        return <CheckCircleIcon sx={{ fontSize: iconSize }} />;
      case 'error':
        return <ErrorIcon sx={{ fontSize: iconSize }} />;
      case 'warning':
        return <WarningIcon sx={{ fontSize: iconSize }} />;
      case 'info':
      default:
        return <InfoIcon sx={{ fontSize: iconSize }} />;
    }
  }, [iconSize]);

  // Memoize base snackbar styles - Mobile-optimized, compact design
  const baseSnackbarStyles = useMemo(() => ({
    minWidth: { xs: 'auto', sm: '280px', md: '320px' },
    maxWidth: { xs: '100%', sm: '360px', md: '400px' },
    width: { xs: '100%', sm: 'auto' },
    borderRadius: { xs: '8px', sm: '10px' },
    // Simplified backdrop for better mobile performance
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    boxShadow: isDark
      ? '0 2px 12px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)'
      : '0 2px 12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05)',
    padding: { xs: '6px 10px', sm: '12px 16px' },
    fontSize: { xs: '0.75rem', sm: '0.875rem' },
    fontWeight: 500,
    lineHeight: 1.3,
    letterSpacing: '0.01em',
    border: 'none',
    minHeight: { xs: 'auto', sm: 'auto' },
    '& .MuiAlert-icon': {
      padding: { xs: '0', sm: '2px 0' },
      marginRight: { xs: '6px', sm: '12px' },
      opacity: 0.95,
      alignSelf: 'center',
      fontSize: { xs: '0.875rem', sm: '1.25rem' },
    },
    '& .MuiAlert-message': {
      padding: '0',
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      overflow: 'hidden',
    },
    '& .MuiAlert-action': {
      padding: '0 0 0 4px',
      marginRight: '-2px',
      marginLeft: 'auto',
      alignSelf: 'center',
      '& .MuiIconButton-root': {
        color: 'inherit',
        opacity: 0.7,
        padding: { xs: '2px', sm: '6px' },
        '&:hover': {
          opacity: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
        },
      },
    },
  }), [isDark]);

  // Memoize severity-specific styles - Subtle, sophisticated colors
  const severityStyles = useMemo(() => ({
    success: {
      background: isDark
        ? 'linear-gradient(135deg, rgba(46, 125, 50, 0.95) 0%, rgba(27, 94, 32, 0.95) 100%)'
        : 'linear-gradient(135deg, rgba(46, 125, 50, 0.92) 0%, rgba(56, 142, 60, 0.92) 100%)',
      '& .MuiAlert-icon': {
        color: '#fff',
      },
      '& .MuiAlert-message': {
        color: '#fff',
      },
    },
    error: {
      background: isDark
        ? 'linear-gradient(135deg, rgba(211, 47, 47, 0.95) 0%, rgba(183, 28, 28, 0.95) 100%)'
        : 'linear-gradient(135deg, rgba(211, 47, 47, 0.92) 0%, rgba(229, 57, 53, 0.92) 100%)',
      '& .MuiAlert-icon': {
        color: '#fff',
      },
      '& .MuiAlert-message': {
        color: '#fff',
      },
    },
    warning: {
      background: isDark
        ? 'linear-gradient(135deg, rgba(237, 108, 2, 0.95) 0%, rgba(230, 81, 0, 0.95) 100%)'
        : 'linear-gradient(135deg, rgba(237, 108, 2, 0.92) 0%, rgba(245, 124, 0, 0.92) 100%)',
      '& .MuiAlert-icon': {
        color: '#fff',
      },
      '& .MuiAlert-message': {
        color: '#fff',
      },
    },
    info: {
      background: isDark
        ? 'linear-gradient(135deg, rgba(2, 136, 209, 0.95) 0%, rgba(1, 87, 155, 0.95) 100%)'
        : 'linear-gradient(135deg, rgba(2, 136, 209, 0.92) 0%, rgba(3, 155, 229, 0.92) 100%)',
      '& .MuiAlert-icon': {
        color: '#fff',
      },
      '& .MuiAlert-message': {
        color: '#fff',
      },
    },
  }), [isDark]);

  // Memoize style getter function - Enhanced for mobile interactions
  const getSnackbarStyles = useCallback((severity, clickable) => {
    const clickableStyles = clickable ? {
      cursor: 'pointer',
      transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      // Desktop hover effect
      '@media (hover: hover)': {
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: isDark
            ? '0 16px 48px rgba(0, 0, 0, 0.5)'
            : '0 16px 48px rgba(0, 0, 0, 0.2)',
        },
      },
      // Mobile/touch feedback - more subtle
      '&:active': {
        transform: isMobile ? 'scale(0.97)' : 'scale(0.98)',
        transition: 'transform 0.1s ease',
      },
      // Add ripple effect hint for clickable snackbars
      position: 'relative',
      overflow: 'hidden',
    } : {
      cursor: 'default',
      transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    };

    return {
      ...baseSnackbarStyles,
      ...clickableStyles,
      ...severityStyles[severity],
    };
  }, [baseSnackbarStyles, severityStyles, isDark, isMobile]);

  return (
    <NotificationContext.Provider value={value}>
      {children}

      {/* AI-styled Snackbar - Minimalistic with glassmorphism */}
      <Portal>
        <Snackbar
          open={!!currentSnackbar}
          autoHideDuration={currentSnackbar?.duration || 4000}
          onClose={handleSnackbarClose}
          anchorOrigin={{
            vertical: isMobile ? 'top' : 'bottom',
            horizontal: isMobile ? 'center' : 'right'
          }}
          TransitionComponent={isMobile ? SlideDownTransition : SlideLeftTransition}
          TransitionProps={{
            timeout: {
              enter: isMobile ? 300 : 250,
              exit: isMobile ? 250 : 200
            }
          }}
          sx={{
            position: 'fixed !important',
            // High z-index to overlay navbar (navbar is 1100, bottom nav is 1200)
            zIndex: '1300 !important',
            // Mobile: Overlay on navbar between logo and bell icon
            top: isMobile
              ? 'calc(env(safe-area-inset-top) + 8px) !important'
              : 'auto !important',
            bottom: isMobile ? 'auto !important' : '24px !important',
            // Center horizontally with padding from logo (left ~60px) and bell icon (right ~60px)
            left: isMobile ? '60px !important' : 'auto !important',
            right: isMobile ? '60px !important' : '24px !important',
            // Auto width to fit content within available space
            width: isMobile ? 'auto !important' : 'auto !important',
            maxWidth: isMobile ? 'calc(100vw - 120px) !important' : '400px !important',
          }}
        >
          {currentSnackbar && (
            <Alert
              onClose={handleSnackbarClose}
              severity={currentSnackbar.severity}
              variant="filled"
              onClick={currentSnackbar.clickable ? currentSnackbar.onClick : undefined}
              icon={getSnackbarIcon(currentSnackbar.severity)}
              sx={getSnackbarStyles(currentSnackbar.severity, currentSnackbar.clickable)}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: { xs: 0.5, sm: 1 },
                  width: '100%',
                }}
              >
                <Box
                  component="span"
                  sx={{
                    flex: 1,
                    wordBreak: 'break-word',
                    display: '-webkit-box',
                    WebkitLineClamp: { xs: 1, sm: 3 },
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: { xs: 'nowrap', sm: 'normal' },
                  }}
                >
                  {currentSnackbar.message}
                </Box>
                {currentSnackbar.clickable && (
                  <Box
                    component="span"
                    sx={{
                      fontSize: { xs: '0.625rem', sm: '0.875rem' },
                      opacity: 0.9,
                      fontWeight: 600,
                      flexShrink: 0,
                      ml: { xs: 0.25, sm: 0.5 },
                    }}
                  >
                    →
                  </Box>
                )}
              </Box>
            </Alert>
          )}
        </Snackbar>
      </Portal>
    </NotificationContext.Provider>
  );
}

/* eslint-disable-next-line react-refresh/only-export-components */
export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

