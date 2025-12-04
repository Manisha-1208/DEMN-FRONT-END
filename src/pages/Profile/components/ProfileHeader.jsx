import { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Avatar, Stack, IconButton, Button, alpha, useTheme } from '@mui/material';
import {
  Settings as SettingsIcon,
  Verified as VerifiedIcon,
  CameraAlt as CameraIcon,
  PhotoLibrary as PostsIcon,
  People as FollowersIcon,
  PersonAdd as FollowingIcon,
  PersonAdd as PersonAddIcon,
  Check as CheckIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { socialAPI } from '../../../services/api';
import { useNotifications } from '../../../context/NotificationContext';
import { Spinner } from '../../../components/feedback';

const ProfileHeader = ({
  user,
  isOwnProfile,
  isMobile,
  uploadingPicture,
  fileInputRef,
  onProfilePictureClick,
  onProfilePictureChange,
  onFollowChange,
  onSettingsOpen,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { showSnackbar } = useNotifications();

  // Follow button state management
  const [isFollowing, setIsFollowing] = useState(user.is_following || false);
  const [followersCount, setFollowersCount] = useState(user.followers_count);
  const [followLoading, setFollowLoading] = useState(false);

  const handleFollow = async () => {
    if (followLoading) return;

    const originalIsFollowing = isFollowing;
    const originalCount = followersCount;

    // Optimistic update
    setIsFollowing(!isFollowing);
    setFollowersCount(prev => isFollowing ? prev - 1 : prev + 1);

    setFollowLoading(true);
    try {
      if (originalIsFollowing) {
        await socialAPI.unfollowUser(user.username);
        showSnackbar(`Unfollowed ${user.username}`, 'success', { duration: 2000 });
      } else {
        await socialAPI.followUser(user.username);
        showSnackbar(`Following ${user.username}! ✓`, 'success', { duration: 2000 });
      }

      if (onFollowChange) {
        onFollowChange(!originalIsFollowing, isFollowing ? followersCount - 1 : followersCount + 1);
      }
    } catch (err) {
      console.error('Failed to follow/unfollow:', err);
      showSnackbar(err.response?.data?.error || 'Failed to update follow status', 'error');
      // Rollback on error
      setIsFollowing(originalIsFollowing);
      setFollowersCount(originalCount);
    } finally {
      setFollowLoading(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.1, type: 'spring', stiffness: 100 },
    }),
  };

  const stats = [
    { label: 'Posts', value: user.posts_count, icon: PostsIcon, color: '#6366f1' },
    { label: 'Followers', value: followersCount, icon: FollowersIcon, color: '#ec4899' },
    { label: 'Following', value: user.following_count, icon: FollowingIcon, color: '#14b8a6' },
  ];

  return (
    <Box
      component={motion.div}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      sx={{
        position: 'relative',
        borderRadius: { xs: 3, sm: 4 },
        overflow: 'hidden',
        marginBottom: { xs: 1.5, sm: 2 },
      }}
    >
      {/* Background gradient header */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: { xs: 100, sm: 140 },
          background: 'linear-gradient(-45deg, #6366f1, #8b5cf6, #a855f7, #d946ef)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 15s ease infinite',
          '@keyframes gradientShift': {
            '0%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
            '100%': { backgroundPosition: '0% 50%' },
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: `linear-gradient(to top, ${theme.palette.background.default}, transparent)`,
          },
        }}
      />

      {/* Floating orbs - hidden on mobile for cleaner look */}
      {[0, 1, 2].map((i) => (
        <Box
          key={i}
          component={motion.div}
          animate={{
            y: [0, -10, 0],
            x: [0, i % 2 === 0 ? 5 : -5, 0],
          }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
          sx={{
            display: { xs: 'none', sm: 'block' },
            position: 'absolute',
            width: 60 + i * 20,
            height: 60 + i * 20,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha('#fff', 0.15)} 0%, transparent 70%)`,
            top: i === 0 ? '10%' : i === 1 ? '30%' : '5%',
            right: i === 0 ? '10%' : i === 1 ? '30%' : '60%',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Main content */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: { xs: 5, sm: 7 },
          paddingBottom: { xs: 1.5, sm: 3 },
          paddingX: { xs: 1.5, sm: 3 },
        }}
      >
        {/* Avatar with gradient ring */}
        <Box
          component={motion.div}
          variants={itemVariants}
          sx={{ position: 'relative', marginBottom: 2 }}
        >
          {/* Animated gradient ring */}
          <Box
            sx={{
              position: 'absolute',
              top: -4,
              left: -4,
              right: -4,
              bottom: -4,
              borderRadius: '50%',
              background: 'linear-gradient(45deg, #6366f1, #ec4899, #f59e0b, #10b981, #6366f1)',
              backgroundSize: '400% 400%',
              animation: 'gradientShift 3s ease infinite',
              padding: '3px',
            }}
          >
            <Box
              sx={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                bgcolor: 'background.default',
              }}
            />
          </Box>

          <Avatar
            component={motion.div}
            whileHover={isOwnProfile ? { scale: 1.05 } : {}}
            whileTap={isOwnProfile ? { scale: 0.95 } : {}}
            src={
              user.profile_picture
                ? `${import.meta.env.VITE_BACKEND_URL || ''}${user.profile_picture}`
                : undefined
            }
            alt={user.username}
            onClick={onProfilePictureClick}
            sx={{
              width: { xs: 80, sm: 120 },
              height: { xs: 80, sm: 120 },
              fontSize: { xs: '2rem', sm: '3rem' },
              fontWeight: 700,
              bgcolor: 'primary.main',
              cursor: isOwnProfile ? 'pointer' : 'default',
              position: 'relative',
              zIndex: 1,
              boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.3)}`,
            }}
          >
            {!user.profile_picture && user.username?.[0]?.toUpperCase()}
          </Avatar>

          {/* Upload overlay */}
          {isOwnProfile && (
            <>
              <input
                type="file"
                ref={fileInputRef}
                onChange={onProfilePictureChange}
                accept="image/*"
                style={{ display: 'none' }}
                aria-label="Change Profile Picture"
              />
              <Box
                component={motion.div}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                onClick={onProfilePictureClick}
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: '50%',
                  bgcolor: alpha('#000', 0.6),
                  backdropFilter: 'blur(4px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 2,
                }}
              >
                {uploadingPicture ? (
                  <Box
                    component={motion.div}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <CameraIcon sx={{ color: 'white', fontSize: 28 }} />
                  </Box>
                ) : (
                  <>
                    <CameraIcon sx={{ color: 'white', fontSize: 28, mb: 0.5 }} />
                    <Typography sx={{ color: 'white', fontSize: '0.75rem', fontWeight: 600 }}>
                      Change
                    </Typography>
                  </>
                )}
              </Box>
            </>
          )}
        </Box>

        {/* Username and actions */}
        <Box
          component={motion.div}
          variants={itemVariants}
          sx={{ textAlign: 'center', marginBottom: { xs: 1.5, sm: 2 } }}
        >
          <Stack direction="row" alignItems="center" justifyContent="center" spacing={0.75}>
            <Typography
              variant="h4"
              sx={{
                fontSize: { xs: '1.25rem', sm: '1.75rem' },
                fontWeight: 800,
                color: 'text.primary',
                letterSpacing: '-0.5px',
              }}
            >
              {user.username}
            </Typography>
            {user.is_verified && (
              <VerifiedIcon
                sx={{
                  fontSize: { xs: 18, sm: 22 },
                  color: '#3b82f6',
                  filter: 'drop-shadow(0 2px 4px rgba(59, 130, 246, 0.4))',
                }}
              />
            )}
          </Stack>

          {user.full_name && (
            <Typography
              sx={{
                fontSize: { xs: '0.875rem', sm: '1rem' },
                fontWeight: 500,
                color: 'text.secondary',
                marginTop: 0.25,
              }}
            >
              {user.full_name}
            </Typography>
          )}
        </Box>

        {/* Stats */}
        <Stack
          component={motion.div}
          variants={itemVariants}
          direction="row"
          spacing={{ xs: 0, sm: 3 }}
          sx={{
            marginBottom: { xs: 1.5, sm: 2 },
            width: { xs: '100%', sm: 'auto' },
            justifyContent: 'center',
          }}
        >
          {stats.map((stat, index) => (
            <Box
              key={stat.label}
              component={motion.div}
              custom={index}
              variants={statVariants}
              whileHover={{ y: -2, scale: 1.02 }}
              sx={{
                textAlign: 'center',
                // Mobile: simple inline stats without boxes
                padding: { xs: '8px 12px', sm: 2 },
                borderRadius: { xs: 0, sm: 3 },
                bgcolor: { xs: 'transparent', sm: isDark ? alpha(stat.color, 0.1) : alpha(stat.color, 0.08) },
                border: { xs: 'none', sm: '1px solid' },
                borderColor: { xs: 'transparent', sm: alpha(stat.color, 0.2) },
                minWidth: { xs: 65, sm: 100 },
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                // Divider between stats on mobile
                '&:not(:last-child)': {
                  borderRight: { xs: `1px solid`, sm: 'none' },
                  borderRightColor: { xs: 'divider', sm: 'transparent' },
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: '1.125rem', sm: '1.5rem' },
                  fontWeight: 800,
                  color: { xs: 'text.primary', sm: stat.color },
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                  fontWeight: 500,
                  color: 'text.secondary',
                  marginTop: { xs: 0.25, sm: 0.5 },
                  textTransform: { xs: 'lowercase', sm: 'uppercase' },
                  letterSpacing: { xs: 0, sm: '0.5px' },
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Stack>

        {/* Bio */}
        {user.bio && (
          <Box
            component={motion.div}
            variants={itemVariants}
            sx={{
              maxWidth: { xs: 300, sm: 400 },
              textAlign: 'center',
              marginBottom: { xs: 1.5, sm: 2 },
              px: { xs: 1, sm: 0 },
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: '0.8125rem', sm: '0.875rem' },
                color: 'text.secondary',
                lineHeight: 1.6,
              }}
            >
              {user.bio}
            </Typography>
          </Box>
        )}

        {/* Action buttons */}
        <Stack
          component={motion.div}
          variants={itemVariants}
          direction="row"
          spacing={1.5}
          alignItems="center"
        >
          {!isOwnProfile && (
            <Button
              onClick={handleFollow}
              disabled={followLoading}
              variant={isFollowing ? 'outlined' : 'contained'}
              color="primary"
              startIcon={
                followLoading ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '1.25em' }}>
                    <Spinner size="sm" color={isFollowing ? 'default' : 'white'} />
                  </Box>
                ) : isFollowing ? (
                  <CheckIcon sx={{ fontSize: 16 }} />
                ) : (
                  <PersonAddIcon sx={{ fontSize: 16 }} />
                )
              }
              sx={{
                whiteSpace: 'nowrap',
                gap: 1,
                fontSize: '0.875rem',
                fontWeight: 600,
                px: 3,
                py: 1,
                borderRadius: 2,
                ...(isFollowing && {
                  bgcolor: 'background.paper',
                  color: 'text.primary',
                  borderColor: 'divider',
                  '&:hover:not(:disabled)': {
                    bgcolor: 'action.hover',
                    borderColor: 'error.main',
                    color: 'error.main',
                  },
                }),
                ...(!isFollowing && {
                  boxShadow: 1,
                  '&:hover:not(:disabled)': {
                    bgcolor: 'primary.dark',
                    transform: 'translateY(-1px)',
                    boxShadow: 2,
                  },
                }),
                [theme.breakpoints.down('md')]: {
                  px: 2,
                  fontSize: '0.75rem',
                },
              }}
            >
              {!followLoading && (isFollowing ? 'Following' : 'Follow')}
            </Button>
          )}
          {isOwnProfile && isMobile && (
            <IconButton
              component={motion.button}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onSettingsOpen}
              aria-label="Settings"
              sx={{
                bgcolor: isDark
                  ? alpha(theme.palette.primary.main, 0.15)
                  : alpha(theme.palette.primary.main, 0.1),
                color: 'primary.main',
                '&:hover': {
                  bgcolor: alpha(theme.palette.primary.main, 0.2),
                },
              }}
            >
              <SettingsIcon />
            </IconButton>
          )}
        </Stack>
      </Box>
    </Box>
  );
};

ProfileHeader.propTypes = {
  user: PropTypes.shape({
    username: PropTypes.string.isRequired,
    profile_picture: PropTypes.string,
    posts_count: PropTypes.number.isRequired,
    followers_count: PropTypes.number.isRequired,
    following_count: PropTypes.number.isRequired,
    full_name: PropTypes.string,
    bio: PropTypes.string,
    is_following: PropTypes.bool,
    is_verified: PropTypes.bool,
  }).isRequired,
  isOwnProfile: PropTypes.bool.isRequired,
  isMobile: PropTypes.bool.isRequired,
  uploadingPicture: PropTypes.bool.isRequired,
  fileInputRef: PropTypes.object.isRequired,
  onProfilePictureClick: PropTypes.func.isRequired,
  onProfilePictureChange: PropTypes.func.isRequired,
  onFollowChange: PropTypes.func.isRequired,
  onSettingsOpen: PropTypes.func.isRequired,
};

export default ProfileHeader;
