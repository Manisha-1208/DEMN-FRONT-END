import { memo } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, alpha, useTheme, CircularProgress, Button, useMediaQuery } from '@mui/material';
import { GridView as GridIcon, SearchOff as NoResultsIcon } from '@mui/icons-material';
import PostCard from '../../../components/PostCard';
import { motion } from 'framer-motion';

const ContentGrid = ({
  isLoading,
  content,
  searchResults,
  activeTab,
  onPostUpdate,
  hasMore = false,
  onLoadMore,
  isLoadingMore = false,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: { xs: 200, sm: 300 },
          py: { xs: 4, sm: 8 },
        }}
      >
        <CircularProgress size={40} thickness={4} />
      </Box>
    );
  }

  if (content.length === 0) {
    return (
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: { xs: 200, sm: 300 },
          padding: { xs: 2, sm: 4 },
          textAlign: 'center',
        }}
      >
        <Box
          component={motion.div}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          sx={{
            width: { xs: 60, sm: 80 },
            height: { xs: 60, sm: 80 },
            borderRadius: 3,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 1.5,
          }}
        >
          {searchResults ? (
            <NoResultsIcon sx={{ fontSize: { xs: 28, sm: 40 }, color: 'text.secondary' }} />
          ) : (
            <GridIcon sx={{ fontSize: { xs: 28, sm: 40 }, color: 'text.secondary' }} />
          )}
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: 'text.primary',
            marginBottom: 0.5,
            fontSize: { xs: '1rem', sm: '1.25rem' },
          }}
        >
          {searchResults ? 'No Results Found' : `No ${activeTab} Yet`}
        </Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: { xs: '0.75rem', sm: '0.875rem' }, maxWidth: 280 }}>
          {searchResults
            ? 'Try adjusting your search query.'
            : `Start sharing your ${activeTab === 'posts' ? 'photos' : 'videos'}!`}
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Box
        sx={{
          display: 'grid',
          // Mobile: single column, Tablet: 2 columns, Desktop: 3 columns
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
          gap: { xs: 2, sm: 2.5, md: 3 },
          width: '100%',
          mt: { xs: 1.5, sm: 2 },
          // Proper padding on mobile for edge gaps
          px: { xs: 0, sm: 0 },
        }}
      >
        {content.map((item, index) => {
          const itemType = item.content_type || (item.video_url ? 'reel' : 'post');
          return (
            <Box
              key={`${itemType}-${item.id}`}
              sx={{
                // Center single column on mobile
                maxWidth: { xs: 500, sm: 'none' },
                mx: { xs: 'auto', sm: 0 },
                width: '100%',
              }}
            >
              <PostCard
                item={item}
                type={itemType}
                onUpdate={onPostUpdate}
                priority={index < 6}
                viewMode={isMobile ? 'feed' : 'grid'}
              />
            </Box>
          );
        })}
      </Box>
      {hasMore && onLoadMore && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 2.5, sm: 3 } }}>
          <Button
            variant="outlined"
            size="medium"
            onClick={onLoadMore}
            disabled={isLoadingMore}
            startIcon={isLoadingMore ? <CircularProgress size={18} thickness={5} /> : null}
          >
            {isLoadingMore ? 'Loading...' : 'Load More'}
          </Button>
        </Box>
      )}
    </>
  );
};

ContentGrid.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  content: PropTypes.array.isRequired,
  searchResults: PropTypes.any,
  activeTab: PropTypes.string.isRequired,
  onPostUpdate: PropTypes.func.isRequired,
  hasMore: PropTypes.bool,
  onLoadMore: PropTypes.func,
  isLoadingMore: PropTypes.bool,
};

export default memo(ContentGrid);
