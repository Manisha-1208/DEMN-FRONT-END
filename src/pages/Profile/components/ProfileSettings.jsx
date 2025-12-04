import PropTypes from 'prop-types';
import {
  Drawer,
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  alpha,
  IconButton,
} from '@mui/material';
import {
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
  Logout as LogoutIcon,
  Edit as EditIcon,
  Close as CloseIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ProfileSettings = ({
  isOpen,
  onClose,
  isDarkMode,
  onThemeToggle,
  onEditProfile,
  onLogout,
}) => {
  const menuItems = [
    {
      icon: EditIcon,
      label: 'Edit Profile',
      onClick: onEditProfile,
      color: '#6366f1',
      gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    },
    {
      icon: isDarkMode ? LightModeIcon : DarkModeIcon,
      label: isDarkMode ? 'Light Mode' : 'Dark Mode',
      onClick: onThemeToggle,
      color: isDarkMode ? '#f59e0b' : '#6366f1',
      gradient: isDarkMode
        ? 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)'
        : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    },
    {
      icon: LogoutIcon,
      label: 'Logout',
      onClick: onLogout,
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #f43f5e 100%)',
      danger: true,
    },
  ];

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.3 },
    }),
  };

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 320 },
          maxWidth: 360,
          borderRadius: { xs: 0, sm: '24px 0 0 24px' },
          bgcolor: 'background.paper',
          backgroundImage: 'none',
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          position: 'relative',
          padding: 3,
          background: 'linear-gradient(-45deg, #6366f1, #8b5cf6, #a855f7, #ec4899)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 15s ease infinite',
          '@keyframes gradientShift': {
            '0%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
            '100%': { backgroundPosition: '0% 50%' },
          },
        }}
      >
        {/* Close button */}
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            color: 'white',
            bgcolor: alpha('#fff', 0.2),
            '&:hover': {
              bgcolor: alpha('#fff', 0.3),
            },
          }}
        >
          <CloseIcon />
        </IconButton>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              bgcolor: alpha('#fff', 0.2),
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <SettingsIcon sx={{ color: 'white', fontSize: 28 }} />
          </Box>
          <Box>
            <Typography
              variant="h6"
              sx={{
                color: 'white',
                fontWeight: 700,
                fontSize: '1.25rem',
              }}
            >
              Quick Actions
            </Typography>
            <Typography
              sx={{
                color: alpha('#fff', 0.8),
                fontSize: '0.8125rem',
              }}
            >
              Manage your account
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Menu Items */}
      <Box sx={{ padding: 2 }}>
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {menuItems.map((item, index) => (
            <ListItem
              key={item.label}
              disablePadding
              component={motion.li}
              custom={index}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              <ListItemButton
                component={motion.div}
                whileHover={{ x: 4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={item.onClick}
                sx={{
                  borderRadius: 3,
                  padding: 2,
                  bgcolor: alpha(item.color, 0.08),
                  border: '1px solid',
                  borderColor: alpha(item.color, 0.2),
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: alpha(item.color, 0.15),
                    borderColor: alpha(item.color, 0.4),
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 48 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2.5,
                      background: item.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 4px 15px ${alpha(item.color, 0.3)}`,
                    }}
                  >
                    <item.icon sx={{ color: 'white', fontSize: 22 }} />
                  </Box>
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: 600,
                    fontSize: '0.9375rem',
                    color: item.danger ? 'error.main' : 'text.primary',
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

ProfileSettings.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  isDarkMode: PropTypes.bool.isRequired,
  onThemeToggle: PropTypes.func.isRequired,
  onEditProfile: PropTypes.func.isRequired,
  onLogout: PropTypes.func.isRequired,
};

export default ProfileSettings;
