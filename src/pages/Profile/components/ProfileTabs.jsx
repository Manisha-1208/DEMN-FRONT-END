import PropTypes from 'prop-types';
import { Box, alpha, useTheme } from '@mui/material';
import { GridView as PostsIcon, VideoLibrary as ReelsIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';

const ProfileTabs = ({ activeTab, onChange }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const tabs = [
    { value: 'posts', label: 'Posts', icon: PostsIcon },
    { value: 'reels', label: 'Reels', icon: ReelsIcon },
  ];

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: { xs: 0.5, sm: 1 },
        marginBottom: { xs: 1.5, sm: 2 },
      }}
    >
      <Box
        sx={{
          display: 'inline-flex',
          gap: { xs: 0.5, sm: 1 },
          padding: { xs: 0.5, sm: 0.75 },
          borderRadius: { xs: 2.5, sm: 3 },
          bgcolor: isDark
            ? alpha(theme.palette.background.paper, 0.6)
            : alpha(theme.palette.grey[100], 0.8),
          backdropFilter: 'blur(10px)',
          border: '1px solid',
          borderColor: isDark
            ? alpha(theme.palette.divider, 0.2)
            : alpha(theme.palette.divider, 0.3),
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.value;

          return (
            <Box
              key={tab.value}
              component={motion.button}
              whileHover={{ scale: isActive ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => onChange(e, tab.value)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 0.5, sm: 1 },
                padding: { xs: '8px 16px', sm: '12px 28px' },
                borderRadius: { xs: 2, sm: 2.5 },
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                transition: 'all 0.2s ease',
                ...(isActive
                  ? {
                    bgcolor: 'primary.main',
                    color: 'white',
                    boxShadow: `0 4px 15px ${alpha(theme.palette.primary.main, 0.4)}`,
                  }
                  : {
                    bgcolor: 'transparent',
                    color: 'text.secondary',
                    '&:hover': {
                      bgcolor: isDark
                        ? alpha(theme.palette.primary.main, 0.15)
                        : alpha(theme.palette.primary.main, 0.1),
                      color: 'primary.main',
                    },
                  }),
              }}
            >
              <Icon sx={{ fontSize: { xs: 16, sm: 20 } }} />
              {tab.label}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

ProfileTabs.propTypes = {
  activeTab: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default ProfileTabs;
