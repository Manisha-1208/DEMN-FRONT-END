import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Dialog,
  Box,
  TextField,
  Typography,
  Button,
  IconButton,
  Avatar,
  Stack,
  alpha,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Close as CloseIcon,
  Person as PersonIcon,
  Edit as EditIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { usersAPI, BACKEND_URL } from '../services/api';
import { useNotifications } from '../context/NotificationContext';
import { Spinner } from './feedback';

const EditProfileModal = ({ isOpen, onClose, user, onProfileUpdated }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isDark = theme.palette.mode === 'dark';
  const { showSnackbar } = useNotifications();
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (bio.length > 150) {
      showSnackbar('Bio must be 150 characters or less', 'error');
      return;
    }

    const trimmedFullName = fullName.trim();
    const trimmedBio = bio.trim();
    const previousUser = user ? { ...user } : null;
    const optimisticUser = user
      ? { ...user, full_name: trimmedFullName, bio: trimmedBio }
      : null;

    if (optimisticUser) {
      onProfileUpdated?.(optimisticUser, { optimistic: true });
    }

    setSaving(true);
    try {
      const response = await usersAPI.updateProfile({
        full_name: trimmedFullName,
        bio: trimmedBio,
      });

      showSnackbar('Profile updated successfully!', 'success');

      if (onProfileUpdated) {
        onProfileUpdated(response.data.user, { optimistic: false });
      }

      onClose();
    } catch (err) {
      console.error('Failed to update profile:', err);
      showSnackbar(err.response?.data?.error || 'Failed to update profile', 'error');
      if (previousUser) {
        onProfileUpdated?.(previousUser, { rollback: true });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFullName(user?.full_name || '');
    setBio(user?.bio || '');
    onClose();
  };

  const bioProgress = (bio.length / 150) * 100;
  const bioWarning = bio.length > 130;

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog
          open={isOpen}
          onClose={handleCancel}
          maxWidth="sm"
          fullWidth
          fullScreen={isMobile}
          PaperProps={{
            component: motion.div,
            initial: { opacity: 0, scale: 0.95, y: 20 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 0.95, y: 20 },
            transition: { duration: 0.2, ease: 'easeOut' },
            sx: {
              borderRadius: isMobile ? 0 : 4,
              overflow: 'hidden',
              bgcolor: 'background.paper',
              backgroundImage: 'none',
              maxHeight: isMobile ? '100%' : 'calc(100vh - 64px)',
              display: 'flex',
              flexDirection: 'column',
            },
          }}
          sx={{
            '& .MuiBackdrop-root': {
              backdropFilter: 'blur(8px)',
              bgcolor: alpha(theme.palette.common.black, 0.5),
            },
          }}
        >
          {/* Header with gradient background */}
          <Box
            sx={{
              position: 'relative',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
              pt: { xs: 4, sm: 5 },
              pb: { xs: 6, sm: 7 },
              px: { xs: 2, sm: 3 },
            }}
          >
            {/* Decorative elements */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
              }}
            >
              {[0, 1, 2].map((i) => (
                <Box
                  key={i}
                  component={motion.div}
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.1, 0.2, 0.1],
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  sx={{
                    position: 'absolute',
                    width: { xs: 80 + i * 30, sm: 100 + i * 40 },
                    height: { xs: 80 + i * 30, sm: 100 + i * 40 },
                    borderRadius: '50%',
                    bgcolor: alpha('#fff', 0.1),
                    top: i === 0 ? '10%' : i === 1 ? '60%' : '30%',
                    right: i === 0 ? '5%' : i === 1 ? '60%' : '80%',
                  }}
                />
              ))}
            </Box>

            {/* Close button */}
            <IconButton
              aria-label="Close dialog"
              onClick={handleCancel}
              sx={{
                position: 'absolute',
                right: { xs: 8, sm: 12 },
                top: { xs: 8, sm: 12 },
                color: 'white',
                bgcolor: alpha('#fff', 0.15),
                backdropFilter: 'blur(4px)',
                '&:hover': {
                  bgcolor: alpha('#fff', 0.25),
                },
              }}
            >
              <CloseIcon />
            </IconButton>

            {/* Title and subtitle */}
            <Stack spacing={0.5} sx={{ position: 'relative', zIndex: 1 }}>
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Box
                  sx={{
                    width: { xs: 36, sm: 44 },
                    height: { xs: 36, sm: 44 },
                    borderRadius: 2,
                    bgcolor: alpha('#fff', 0.2),
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <EditIcon sx={{ color: 'white', fontSize: { xs: 20, sm: 24 } }} />
                </Box>
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      color: 'white',
                      fontWeight: 700,
                      fontSize: { xs: '1.25rem', sm: '1.5rem' },
                    }}
                  >
                    Edit Profile
                  </Typography>
                  <Typography
                    sx={{
                      color: alpha('#fff', 0.8),
                      fontSize: { xs: '0.8125rem', sm: '0.875rem' },
                    }}
                  >
                    Update your personal information
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Box>

          {/* Avatar section - overlapping the header */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              mt: { xs: -4, sm: -5 },
              mb: { xs: 2, sm: 3 },
              position: 'relative',
              zIndex: 2,
            }}
          >
            <Box sx={{ position: 'relative' }}>
              <Avatar
                src={user?.profile_picture ? `${BACKEND_URL}${user.profile_picture}` : undefined}
                alt={user?.username}
                sx={{
                  width: { xs: 80, sm: 100 },
                  height: { xs: 80, sm: 100 },
                  border: `4px solid ${theme.palette.background.paper}`,
                  boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.15)}`,
                  bgcolor: 'primary.main',
                  fontSize: { xs: '2rem', sm: '2.5rem' },
                  fontWeight: 700,
                }}
              >
                {!user?.profile_picture && (user?.username?.[0]?.toUpperCase() || <PersonIcon sx={{ fontSize: 40 }} />)}
              </Avatar>
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  border: `2px solid ${theme.palette.background.paper}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <EditIcon sx={{ color: 'white', fontSize: 14 }} />
              </Box>
            </Box>
          </Box>

          {/* Scrollable content wrapper */}
          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Username display */}
            <Typography
              align="center"
              sx={{
                fontWeight: 600,
                fontSize: { xs: '1rem', sm: '1.125rem' },
                color: 'text.primary',
                mb: { xs: 2, sm: 3 },
                flexShrink: 0,
              }}
            >
              @{user?.username}
            </Typography>

            {/* Form content */}
            <Box
              sx={{
                px: { xs: 2, sm: 4 },
                py: 0,
                flex: 1,
              }}
            >
              <Box
                component="form"
                id="edit-profile-form"
                onSubmit={handleSubmit}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: { xs: 2.5, sm: 3 },
                }}
              >
                {/* Full Name Field */}
                <Box>
                  <Typography
                    component="label"
                    htmlFor="fullName"
                    sx={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'text.primary',
                      mb: 1,
                    }}
                  >
                    Full Name
                  </Typography>
                  <TextField
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    slotProps={{ htmlInput: { maxLength: 100 } }}
                    disabled={saving}
                    autoComplete="name"
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        bgcolor: isDark ? alpha(theme.palette.common.white, 0.03) : alpha(theme.palette.common.black, 0.02),
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          bgcolor: isDark ? alpha(theme.palette.common.white, 0.05) : alpha(theme.palette.common.black, 0.03),
                        },
                        '&.Mui-focused': {
                          bgcolor: 'transparent',
                        },
                      },
                    }}
                  />
                </Box>

                {/* Bio Field */}
                <Box>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography
                      component="label"
                      htmlFor="bio"
                      sx={{
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: 'text.primary',
                      }}
                    >
                      Bio
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        color: bioWarning ? 'warning.main' : 'text.secondary',
                      }}
                    >
                      {bio.length}/150
                    </Typography>
                  </Stack>
                  <TextField
                    id="bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Write a short bio about yourself..."
                    slotProps={{ htmlInput: { maxLength: 150 } }}
                    disabled={saving}
                    multiline
                    rows={isMobile ? 3 : 4}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        bgcolor: isDark ? alpha(theme.palette.common.white, 0.03) : alpha(theme.palette.common.black, 0.02),
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          bgcolor: isDark ? alpha(theme.palette.common.white, 0.05) : alpha(theme.palette.common.black, 0.03),
                        },
                        '&.Mui-focused': {
                          bgcolor: 'transparent',
                        },
                      },
                    }}
                  />
                  {/* Progress bar */}
                  <Box
                    sx={{
                      mt: 1,
                      height: 3,
                      borderRadius: 1.5,
                      bgcolor: isDark ? alpha(theme.palette.common.white, 0.1) : alpha(theme.palette.common.black, 0.08),
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      component={motion.div}
                      initial={{ width: 0 }}
                      animate={{ width: `${bioProgress}%` }}
                      transition={{ duration: 0.3 }}
                      sx={{
                        height: '100%',
                        borderRadius: 1.5,
                        bgcolor: bioWarning
                          ? bio.length >= 150
                            ? 'error.main'
                            : 'warning.main'
                          : 'primary.main',
                        transition: 'background-color 0.3s ease',
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Action buttons */}
            <Box
              sx={{
                px: { xs: 2, sm: 3 },
                py: { xs: 2, sm: 2.5 },
                display: 'flex',
                flexDirection: 'row',
                gap: 1.5,
                justifyContent: 'flex-end',
                flexShrink: 0,
                borderTop: 1,
                borderColor: 'divider',
              }}
            >
              <Button
                type="button"
                onClick={handleCancel}
                variant="outlined"
                size="medium"
                disabled={saving}
                sx={{
                  px: 2.5,
                  py: 1,
                  borderRadius: 1.5,
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  textTransform: 'none',
                  minWidth: { xs: 'auto', sm: 100 },
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                form="edit-profile-form"
                variant="contained"
                size="medium"
                disabled={saving}
                startIcon={
                  saving ? (
                    <Spinner size="sm" color="white" />
                  ) : (
                    <SaveIcon sx={{ fontSize: 16 }} />
                  )
                }
                sx={{
                  px: 2.5,
                  py: 1,
                  borderRadius: 1.5,
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  textTransform: 'none',
                  minWidth: { xs: 'auto', sm: 120 },
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  boxShadow: `0 2px 8px ${alpha('#6366f1', 0.3)}`,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #5558e3 0%, #7c4fe0 100%)',
                    boxShadow: `0 4px 12px ${alpha('#6366f1', 0.4)}`,
                  },
                  '&:disabled': {
                    background: isDark ? alpha(theme.palette.common.white, 0.12) : alpha(theme.palette.common.black, 0.12),
                    boxShadow: 'none',
                  },
                }}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </Box>
          </Box>
        </Dialog>
      )}
    </AnimatePresence>
  );
};

EditProfileModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  user: PropTypes.shape({
    username: PropTypes.string,
    full_name: PropTypes.string,
    bio: PropTypes.string,
    profile_picture: PropTypes.string,
  }),
  onProfileUpdated: PropTypes.func,
};

export default EditProfileModal;
