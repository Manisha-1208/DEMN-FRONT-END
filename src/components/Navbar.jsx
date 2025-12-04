import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  Box,
  IconButton,
  Avatar,
  Tooltip,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Button,
  styled,
  alpha,
  ButtonBase,
  useScrollTrigger,
} from '@mui/material';
import {
  Home as HomeIcon,
  Explore as ExploreIcon,
  AddBox as AddBoxIcon,
  VideoLibrary as VideoLibraryIcon,
  Analytics as AnalyticsIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
  Edit as EditIcon,
  BarChart as BarChartIcon,
  SlowMotionVideo as ReelsIcon,
  MoreHoriz as MoreIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { BACKEND_URL } from '../services/api';
import NotificationBell from './NotificationBell';
import EditProfileModal from './EditProfileModal';
import {
  MobileBottomSheet,
  BottomSheetOption,
  BottomSheetOptionText,
  BottomSheetOptionSubtext,
  BottomSheetDivider,
  mobileNavbarActionsStyles,
  navbarActionsSheetConfig,
} from './mobile';

// Animations
// const slideUpMobile = keyframes`
//   from {
//     transform: translateY(100%);
//     opacity: 0;
//   }
//   to {
//     transform: translateY(0);
//     opacity: 1;
//   }
// `;

// Styled components
const StyledIconButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== 'active',
})(({ theme, active }) => ({
  color: active ? theme.palette.primary.main : theme.palette.text.primary,
  borderRadius: theme.spacing(1),
  padding: theme.spacing(1.5),
  transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  minWidth: 48,
  width: 48,
  height: 48,
  [theme.breakpoints.up('lg')]: {
    minWidth: 44,
    width: 44,
    height: 44,
  },
  // Disable hover transform on touch devices for performance
  '@media (hover: hover)': {
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
      transform: 'translateY(-2px)',
    },
  },
  '&::after': active ? {
    content: '""',
    position: 'absolute',
    left: 0,
    width: '3px',
    height: '70%',
    backgroundColor: theme.palette.primary.main,
    borderRadius: '0 4px 4px 0',
  } : {},
}));

const StyledNavbar = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isVisible' && prop !== 'isDesktopLeft',
})(({ theme, isVisible, isDesktopLeft }) => ({
  // Solid background for mobile performance (no backdrop-filter)
  background: theme.palette.background.paper,
  // Desktop only: enable backdrop blur
  [theme.breakpoints.up('md')]: {
    background: theme.palette.mode === 'dark'
      ? alpha(theme.palette.background.paper, 0.85)
      : alpha(theme.palette.background.paper, 0.92),
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
  },
  borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
  padding: 0,
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  width: '100%',
  zIndex: 1100,
  // GPU acceleration for transform
  willChange: 'transform',
  transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  boxShadow: theme.shadows[1],
  ...(isDesktopLeft && {
    [theme.breakpoints.up('lg')]: {
      position: 'fixed',
      top: 0,
      left: 0,
      bottom: 0,
      width: 80,
      borderRight: `1px solid ${theme.palette.divider}`,
      borderBottom: 'none',
      boxShadow: theme.shadows[8],
      transform: 'none',
      opacity: 1,
    },
  }),
}));

const StyledNavbarContent = styled(Box)(({ theme }) => ({
  maxWidth: 'min(100%, 1200px)',
  margin: '0 auto',
  padding: theme.spacing(1, 1.5),
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: theme.spacing(1.25),
  [theme.breakpoints.up('lg')]: {
    height: '100%',
    maxWidth: '100%',
    padding: theme.spacing(2.5, 1),
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing(1.5),
  },
}));

const StyledBrandLink = styled(Link)(({ theme }) => ({
  textDecoration: 'none',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  '&:hover img': {
    transform: 'scale(1.08)',
    filter: `drop-shadow(0 0 8px ${alpha(theme.palette.primary.main, 0.4)})`,
  },
}));

const StyledBrandIcon = styled('img')(({ theme }) => ({
  height: theme.spacing(4),
  width: 'auto',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  [theme.breakpoints.up('sm')]: {
    height: theme.spacing(5.25),
  },
}));

const StyledMobileNav = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isVisible',
})(({ theme, isVisible }) => ({
  display: 'flex',
  position: 'fixed',
  // Floating pill style: lifted from bottom with side margins
  bottom: `calc(${theme.spacing(0.25)} + env(safe-area-inset-bottom))`,
  left: theme.spacing(2),
  right: theme.spacing(2),
  // Rounded corners for pill shape
  borderRadius: theme.spacing(3),

  // Elevated card-like appearance
  background: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: theme.palette.mode === 'dark'
    ? '0 4px 20px rgba(0, 0, 0, 0.4)'
    : '0 4px 20px rgba(0, 0, 0, 0.1)',
  // Higher z-index to stay above FAB
  zIndex: 1200,
  justifyContent: 'space-around', // Instagram-style: even spacing
  alignItems: 'center',
  // Compact padding for floating style
  padding: theme.spacing(1.25, 1.5),
  // GPU acceleration
  willChange: 'transform',
  transform: isVisible ? 'translateZ(0)' : 'translateY(120%)',
  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  [theme.breakpoints.up('md')]: {
    display: 'none !important',
  },
  '&::after': {
    content: 'none', // Disabled for floating pill design
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -1,
    height: 'env(safe-area-inset-bottom)',
    background: theme.palette.background.paper,
    borderTop: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
  },
}));

const MobileNavButton = styled(ButtonBase)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.5, 0.75),
  borderRadius: theme.spacing(1.5),
  color: theme.palette.text.secondary,
  textDecoration: 'none',
  transition: 'color 0.2s ease, background-color 0.2s ease',
  '& svg': {
    fontSize: 22,
  },
  '&.active': {
    color: theme.palette.primary.main,
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
  },
  '&:focus-visible': {
    outline: `2px solid ${alpha(theme.palette.primary.main, 0.4)}`,
    outlineOffset: 2,
  },
}));

const MobileNavLabel = styled(Typography)(() => ({
  fontSize: '0.65rem',
  fontWeight: 600,
  lineHeight: 1,
  textTransform: 'capitalize',
}));

const MOBILE_TOP_NAV_HEIGHT = 64;
const MOBILE_BOTTOM_NAV_HEIGHT = 72; // Floating pill nav: ~48px inner height + 12px bottom offset + safe area

const Navbar = () => {
  const { isAuthenticated, user, logout, updateUser } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [forcedVisibility, setForcedVisibility] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);
  const queryClient = useQueryClient();
  const lastScrollPosition = useRef(0);
  const previousHideState = useRef(false);
  const scrollTarget = typeof window !== 'undefined' ? window : undefined;

  const hideNavOnScroll = useScrollTrigger({
    target: scrollTarget,
    threshold: 0,
    disableHysteresis: true,
    getTrigger: ({ target }) => {
      const activeTarget = target || scrollTarget;
      if (!activeTarget) {
        previousHideState.current = false;
        return false;
      }

      let currentScroll = 0;
      if (activeTarget === scrollTarget && scrollTarget) {
        currentScroll = scrollTarget.scrollY ?? scrollTarget.pageYOffset ?? 0;
      } else {
        currentScroll = activeTarget.scrollTop
          ?? activeTarget.pageYOffset
          ?? activeTarget.ownerDocument?.documentElement?.scrollTop
          ?? 0;
      }

      const lastScroll = lastScrollPosition.current;
      lastScrollPosition.current = currentScroll;

      // Avoid jitter when scroll delta is negligible
      if (Math.abs(currentScroll - lastScroll) < 2) {
        return previousHideState.current;
      }

      // Always show near top of page
      if (currentScroll < 10) {
        previousHideState.current = false;
        return false;
      }

      // Scrolling up should reveal nav
      if (currentScroll < lastScroll) {
        previousHideState.current = false;
        return false;
      }

      const shouldHide = currentScroll > lastScroll && currentScroll > 80;
      previousHideState.current = shouldHide;
      return shouldHide;
    },
  });


  useEffect(() => {
    const handleImmersiveToggle = (event) => {
      if (typeof event.detail === 'boolean') {
        setForcedVisibility(event.detail);
      } else if (event.detail === null) {
        setForcedVisibility(null);
      }
    };

    window.addEventListener('immersive-nav-toggle', handleImmersiveToggle);

    return () => {
      window.removeEventListener('immersive-nav-toggle', handleImmersiveToggle);
    };
  }, []);

  const resolvedVisibility = typeof forcedVisibility === 'boolean' ? forcedVisibility : !hideNavOnScroll;

  // Memoize navigation items to prevent recreation on every render
  const navItems = useMemo(() => {
    if (!isAuthenticated) return [];

    return [
      {
        to: '/feed',
        label: 'Feed',
        icon: <HomeIcon />,
      },
      {
        to: '/explore',
        label: 'Explore',
        icon: <ExploreIcon />,
      },
      {
        to: '/reels',
        label: 'Reels',
        icon: <ReelsIcon />,
      },
      {
        to: '/create/post',
        label: 'Create Post',
        icon: <AddBoxIcon />,
      },
      {
        to: '/create/reel',
        label: 'Create Reel',
        icon: <VideoLibraryIcon />,
      },
      {
        to: '/analytics',
        label: 'Analytics',
        icon: <AnalyticsIcon />,
      },
    ];
  }, [isAuthenticated]);

  const mobileNavItems = useMemo(() => {
    if (!isAuthenticated) return [];

    const items = [
      {
        key: 'feed',
        to: '/feed',
        label: 'Feed',
        icon: <HomeIcon />,
      },
      {
        key: 'explore',
        to: '/explore',
        label: 'Explore',
        icon: <ExploreIcon />,
      },
      {
        key: 'more',
        label: 'More',
        action: 'sheet',
        icon: <MoreIcon />,
      },
      {
        key: 'reels',
        to: '/reels',
        label: 'Reels',
        icon: <ReelsIcon />,
      },
    ];

    if (user?.username) {
      items.push({
        key: 'profile',
        to: `/profile/${user.username}`,
        label: 'Profile',
        isProfile: true,
      });
    }

    return items;
  }, [isAuthenticated, user?.username]);

  const openQuickActions = useCallback(() => setIsQuickActionsOpen(true), []);
  const closeQuickActions = useCallback(() => setIsQuickActionsOpen(false), []);
  const handleQuickActionSelect = useCallback((path) => {
    closeQuickActions();
    navigate(path);
  }, [closeQuickActions, navigate]);

  // Memoized handlers
  const handleSettingsOpen = useCallback(() => setIsSettingsOpen(true), []);
  const handleSettingsClose = useCallback(() => setIsSettingsOpen(false), []);
  const handleEditProfileOpen = useCallback(() => {
    setIsEditProfileOpen(true);
    setIsSettingsOpen(false);
  }, []);
  const handleEditProfileClose = useCallback(() => setIsEditProfileOpen(false), []);
  const handleProfileUpdated = useCallback((partialUser, options = {}) => {
    if (!partialUser) return;

    const mergeUser = (prev = {}) => ({
      ...prev,
      ...partialUser,
      stats: {
        ...prev?.stats,
        ...partialUser?.stats,
      },
    });

    updateUser((prevUser) => mergeUser(prevUser));

    const targetUsername = partialUser?.username || user?.username;
    if (targetUsername) {
      queryClient.setQueryData(['user', targetUsername], (prevData) => mergeUser(prevData));
      if (!options.optimistic && !options.rollback) {
        queryClient.invalidateQueries({ queryKey: ['user', targetUsername], exact: true });
      }
    }
  }, [updateUser, queryClient, user?.username]);
  const handleLogout = useCallback(() => {
    logout();
    setIsSettingsOpen(false);
  }, [logout]);
  const handleThemeToggle = useCallback(() => {
    toggleTheme();
    setIsSettingsOpen(false);
  }, [toggleTheme]);

  useEffect(() => {
    if (isAuthenticated) {
      document.body.classList.add('has-left-nav');
    } else {
      document.body.classList.remove('has-left-nav');
    }

    return () => {
      document.body.classList.remove('has-left-nav');
    };
  }, [isAuthenticated]);

  useEffect(() => {
    const root = document.documentElement;
    if (!root) return undefined;

    const topOffset = resolvedVisibility ? `${MOBILE_TOP_NAV_HEIGHT}px` : '0px';
    const bottomOffset = isAuthenticated && resolvedVisibility
      ? `${MOBILE_BOTTOM_NAV_HEIGHT}px`
      : '0px';

    root.style.setProperty('--app-mobile-top-offset', topOffset);
    root.style.setProperty('--app-mobile-bottom-offset', bottomOffset);

    return () => {
      root.style.removeProperty('--app-mobile-top-offset');
      root.style.removeProperty('--app-mobile-bottom-offset');
    };
  }, [isAuthenticated, resolvedVisibility]);

  return (
    <>
      <StyledNavbar
        component="nav"
        isVisible={resolvedVisibility}
        isDesktopLeft={isAuthenticated}
      >
        <StyledNavbarContent>
          <StyledBrandLink to="/">
            <StyledBrandIcon src="/icons/icon-source.svg" alt="D.E.M.N" />
          </StyledBrandLink>

          {isAuthenticated ? (
            <>
              {/* Desktop Navigation Links - Hidden on Mobile */}
              <Box
                sx={{
                  display: { xs: 'none', lg: 'flex' },
                  flexDirection: 'column',
                  gap: 1,
                  flex: 1,
                  width: { lg: 'auto' },
                  alignItems: { lg: 'center' },
                }}
              >
                {navItems.map((item) => (
                  <Tooltip key={item.to} title={item.label} placement="right" arrow>
                    <StyledIconButton
                      component={NavLink}
                      to={item.to}
                      aria-label={item.label}
                      sx={(theme) => ({
                        '&.active': {
                          color: theme.palette.primary.main,
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            left: 0,
                            width: '3px',
                            height: '70%',
                            backgroundColor: theme.palette.primary.main,
                            borderRadius: '0 4px 4px 0',
                          },
                        },
                      })}
                    >
                      {item.icon}
                    </StyledIconButton>
                  </Tooltip>
                ))}
              </Box>

              {/* Mobile Top Bar - Only Logo and Notification */}
              <Box
                sx={{
                  display: { xs: 'flex', md: 'none' },
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  flex: 1,
                  gap: 1,
                  pr: 2
                }}
              >
                <NotificationBell />
              </Box>

              {/* Desktop Controls - Hidden on Mobile */}
              <Box
                sx={{
                  display: { xs: 'none', lg: 'flex' },
                  flexDirection: 'column',
                  gap: 1,
                  alignItems: { lg: 'center' },
                  width: { lg: 'auto' },
                  mt: { lg: 'auto' },
                }}
              >
                <NotificationBell />
                {user?.username && (
                  <Tooltip title="Profile" placement="right" arrow>
                    <IconButton
                      component={NavLink}
                      to={`/profile/${user.username}`}
                      sx={{
                        p: 0.5,
                        '&:hover': {
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      <Avatar
                        src={user.profile_picture ? `${BACKEND_URL}${user.profile_picture}` : undefined}
                        alt={user.username}
                        sx={{
                          width: 40,
                          height: 40,
                          border: 2,
                          borderColor: 'primary.main',
                        }}
                      >
                        {user.username.charAt(0).toUpperCase()}
                      </Avatar>
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title="Settings" placement="right" arrow>
                  <IconButton onClick={handleSettingsOpen} aria-label="Settings">
                    <SettingsIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Tooltip title={isDarkMode ? 'Light Mode' : 'Dark Mode'}>
                <IconButton onClick={toggleTheme} aria-label="Toggle theme">
                  {isDarkMode ? <LightModeIcon /> : <DarkModeIcon />}
                </IconButton>
              </Tooltip>
              <Button variant="outlined" color="primary" component={Link} to="/login" size="small">
                Login
              </Button>
              <Button variant="contained" color="primary" component={Link} to="/register" size="small">
                Register
              </Button>
            </Box>
          )}
        </StyledNavbarContent>
      </StyledNavbar>

      {/* Settings Drawer */}
      <Drawer
        anchor="right"
        open={isSettingsOpen}
        onClose={handleSettingsClose}
        PaperProps={{
          sx: {
            width: 300,
            borderRadius: '16px 0 0 16px',
          },
        }}
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={700} mb={2}>
            Quick Actions
          </Typography>
          <List>
            {user && (
              <>
                <ListItem
                  button
                  onClick={handleEditProfileOpen}
                  sx={{
                    borderRadius: 2,
                    mb: 1,
                    cursor: 'pointer',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      bgcolor: 'action.hover',
                      transform: 'translateX(4px)',
                      boxShadow: (theme) =>
                        theme.palette.mode === 'dark'
                          ? '0 2px 8px rgba(0, 0, 0, 0.3)'
                          : '0 2px 8px rgba(0, 0, 0, 0.1)',
                      '& .MuiListItemIcon-root': {
                        transform: 'scale(1.1)',
                      },
                    },
                    '&:active': {
                      transform: 'translateX(2px)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ transition: 'transform 0.2s ease' }}>
                    <EditIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Edit Profile"
                    slotProps={{
                      primary: {
                        sx: { color: 'text.primary', fontWeight: 500 }
                      }
                    }}
                  />
                </ListItem>
                <Divider sx={{ my: 1 }} />
              </>
            )}
            <ListItem
              button
              component={Link}
              to="/stats"
              onClick={handleSettingsClose}
              sx={{
                borderRadius: 2,
                mb: 1,
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  bgcolor: 'action.hover',
                  transform: 'translateX(4px)',
                  boxShadow: (theme) =>
                    theme.palette.mode === 'dark'
                      ? '0 2px 8px rgba(0, 0, 0, 0.3)'
                      : '0 2px 8px rgba(0, 0, 0, 0.1)',
                  '& .MuiListItemIcon-root': {
                    transform: 'scale(1.1)',
                  },
                },
                '&:active': {
                  transform: 'translateX(2px)',
                },
              }}
            >
              <ListItemIcon sx={{ transition: 'transform 0.2s ease' }}>
                <BarChartIcon color="secondary" />
              </ListItemIcon>
              <ListItemText
                primary="Platform Stats"
                slotProps={{
                  primary: {
                    sx: { color: 'text.primary', fontWeight: 500 }
                  }
                }}
              />
            </ListItem>
            <ListItem
              button
              onClick={handleThemeToggle}
              sx={{
                borderRadius: 2,
                mb: 1,
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  bgcolor: 'action.hover',
                  transform: 'translateX(4px)',
                  boxShadow: (theme) =>
                    theme.palette.mode === 'dark'
                      ? '0 2px 8px rgba(0, 0, 0, 0.3)'
                      : '0 2px 8px rgba(0, 0, 0, 0.1)',
                  '& .MuiListItemIcon-root': {
                    transform: 'scale(1.1)',
                  },
                },
                '&:active': {
                  transform: 'translateX(2px)',
                },
              }}
            >
              <ListItemIcon sx={{ transition: 'transform 0.2s ease' }}>
                {isDarkMode ? <LightModeIcon color="primary" /> : <DarkModeIcon color="primary" />}
              </ListItemIcon>
              <ListItemText
                primary="Toggle Theme"
                slotProps={{
                  primary: {
                    sx: { color: 'text.primary', fontWeight: 500 }
                  }
                }}
              />
            </ListItem>
            <Divider sx={{ my: 1 }} />
            <ListItem
              button
              onClick={handleLogout}
              sx={{
                borderRadius: 2,
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  bgcolor: 'error.light',
                  transform: 'translateX(4px)',
                  boxShadow: (theme) =>
                    theme.palette.mode === 'dark'
                      ? '0 2px 8px rgba(211, 47, 47, 0.3)'
                      : '0 2px 8px rgba(211, 47, 47, 0.2)',
                  '& .MuiListItemIcon-root': {
                    color: 'error.main',
                    transform: 'scale(1.1)',
                  },
                  '& .MuiListItemText-primary': {
                    color: 'error.main',
                    fontWeight: 600,
                  },
                },
                '&:active': {
                  transform: 'translateX(2px)',
                },
              }}
            >
              <ListItemIcon sx={{ transition: 'transform 0.2s ease' }}>
                <LogoutIcon color="error" />
              </ListItemIcon>
              <ListItemText
                primary="Logout"
                slotProps={{
                  primary: {
                    sx: { color: 'error.main' }
                  }
                }}
              />
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Edit Profile Modal */}
      {user && (
        <EditProfileModal
          isOpen={isEditProfileOpen}
          onClose={handleEditProfileClose}
          user={user}
          onProfileUpdated={handleProfileUpdated}
        />
      )}

      <MobileBottomSheet
        open={isQuickActionsOpen}
        onClose={closeQuickActions}
        title={navbarActionsSheetConfig.title}
        showDragHandle={navbarActionsSheetConfig.showDragHandle}
        showHeader={navbarActionsSheetConfig.showHeader}
        fullHeight={navbarActionsSheetConfig.fullHeight}
      >
        <Box sx={mobileNavbarActionsStyles.container}>
          <BottomSheetOption
            onClick={() => handleQuickActionSelect('/create/post')}
            sx={mobileNavbarActionsStyles.option}
          >
            <AddBoxIcon color="primary" sx={mobileNavbarActionsStyles.optionIcon} />
            <Box sx={mobileNavbarActionsStyles.optionTextContainer}>
              <BottomSheetOptionText sx={mobileNavbarActionsStyles.optionText}>New Post</BottomSheetOptionText>
              <BottomSheetOptionSubtext sx={mobileNavbarActionsStyles.optionSubtext}>
                Share an update with an image and caption.
              </BottomSheetOptionSubtext>
            </Box>
          </BottomSheetOption>

          <BottomSheetOption
            onClick={() => handleQuickActionSelect('/create/reel')}
            sx={mobileNavbarActionsStyles.option}
          >
            <VideoLibraryIcon color="secondary" sx={mobileNavbarActionsStyles.optionIcon} />
            <Box sx={mobileNavbarActionsStyles.optionTextContainer}>
              <BottomSheetOptionText sx={mobileNavbarActionsStyles.optionText}>New Reel</BottomSheetOptionText>
              <BottomSheetOptionSubtext sx={mobileNavbarActionsStyles.optionSubtext}>
                Upload short-form video content.
              </BottomSheetOptionSubtext>
            </Box>
          </BottomSheetOption>

          <BottomSheetDivider sx={mobileNavbarActionsStyles.divider} />

          <BottomSheetOption
            onClick={() => handleQuickActionSelect('/analytics')}
            sx={mobileNavbarActionsStyles.option}
          >
            <AnalyticsIcon color="info" sx={mobileNavbarActionsStyles.optionIcon} />
            <Box sx={mobileNavbarActionsStyles.optionTextContainer}>
              <BottomSheetOptionText sx={mobileNavbarActionsStyles.optionText}>Analytics</BottomSheetOptionText>
              <BottomSheetOptionSubtext sx={mobileNavbarActionsStyles.optionSubtext}>
                Review engagement insights on the go.
              </BottomSheetOptionSubtext>
            </Box>
          </BottomSheetOption>
        </Box>
      </MobileBottomSheet>

      {/* Mobile Bottom Navigation */}
      {isAuthenticated && (
        <StyledMobileNav role="navigation" aria-label="Primary" isVisible={resolvedVisibility}>
          {mobileNavItems.map((item) => {
            const isAction = item.action === 'sheet';
            const Component = isAction ? 'button' : NavLink;
            const componentProps = isAction
              ? { onClick: openQuickActions, type: 'button' }
              : {
                to: item.to,
                className: ({ isActive }) => (isActive ? 'active' : undefined),
              };

            return (
              <MobileNavButton
                key={item.key}
                component={Component}
                {...componentProps}
                aria-label={item.label}
              >
                {item.isProfile ? (
                  user?.username ? (
                    <Avatar
                      src={user.profile_picture ? `${BACKEND_URL}${user.profile_picture}` : undefined}
                      alt={user.username}
                      sx={{
                        width: 28,
                        height: 28,
                        border: 2,
                        borderColor: 'currentColor',
                        transition: 'border-color 200ms ease',
                      }}
                    >
                      {user.username.charAt(0).toUpperCase()}
                    </Avatar>
                  ) : (
                    <Avatar sx={{ width: 28, height: 28 }}>?</Avatar>
                  )
                ) : (
                  item.icon
                )}
                <MobileNavLabel component="span">{item.label}</MobileNavLabel>
              </MobileNavButton>
            );
          })}
        </StyledMobileNav>
      )}
    </>
  );
};

export default React.memo(Navbar);