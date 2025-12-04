import PropTypes from 'prop-types';
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  CircularProgress,
  Alert,
  Typography,
  Chip,
  Stack,
  alpha,
  useTheme,
} from '@mui/material';
import { Search as SearchIcon, Clear as ClearIcon, Psychology as AIIcon } from '@mui/icons-material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { motion } from 'framer-motion';

const AISearchSection = ({
  searchQuery,
  searching,
  searchError,
  searchResults,
  searchMetadata,
  onSearchChange,
  onSearchSubmit,
  onClearSearch,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.3 }}
      sx={{
        width: '100%',
        maxWidth: { xs: '100%', sm: 520 },
        margin: '0 auto',
        marginTop: { xs: 1, sm: 2 },
        marginBottom: { xs: 1.5, sm: 2 },
        px: { xs: 0, sm: 0 },
      }}
    >
      {/* Search Form */}
      <Box component="form" onSubmit={onSearchSubmit}>
        <TextField
          fullWidth
          placeholder="Search your content with AI..."
          value={searchQuery}
          onChange={onSearchChange}
          disabled={searching}
          size="small"
          inputProps={{ maxLength: 100 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: 1.5,
                    background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 0.5,
                  }}
                >
                  <AutoAwesomeIcon sx={{ fontSize: 14, color: 'white' }} />
                </Box>
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <Stack direction="row" spacing={0.5} alignItems="center">
                  {searchQuery && (
                    <IconButton
                      onClick={onClearSearch}
                      size="small"
                      sx={{
                        width: 28,
                        height: 28,
                        color: 'text.secondary',
                        '&:hover': {
                          bgcolor: alpha(theme.palette.error.main, 0.1),
                          color: 'error.main',
                        },
                      }}
                    >
                      <ClearIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  )}
                  <Tooltip title={searching ? 'Searching...' : 'Search'}>
                    <span>
                      <IconButton
                        type="submit"
                        disabled={searching || !searchQuery.trim()}
                        sx={{
                          background:
                            'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                          color: 'white',
                          width: 32,
                          height: 32,
                          boxShadow: `0 2px 8px ${alpha('#6366f1', 0.3)}`,
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            background:
                              'linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)',
                            transform: 'scale(1.05)',
                          },
                          '&:disabled': {
                            background: theme.palette.action.disabledBackground,
                            color: theme.palette.action.disabled,
                            boxShadow: 'none',
                          },
                        }}
                      >
                        {searching ? (
                          <CircularProgress size={16} sx={{ color: 'inherit' }} />
                        ) : (
                          <SearchIcon sx={{ fontSize: 18 }} />
                        )}
                      </IconButton>
                    </span>
                  </Tooltip>
                </Stack>
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
              bgcolor: isDark
                ? alpha(theme.palette.background.paper, 0.6)
                : 'background.paper',
              backdropFilter: 'blur(10px)',
              pr: 1,
              '& fieldset': {
                borderColor: isDark
                  ? alpha(theme.palette.divider, 0.3)
                  : theme.palette.divider,
                borderWidth: 1,
              },
              '&:hover fieldset': {
                borderColor: alpha('#6366f1', 0.5),
              },
              '&.Mui-focused fieldset': {
                borderColor: '#6366f1',
                borderWidth: 2,
              },
            },
            '& .MuiInputBase-input': {
              fontSize: '0.875rem',
              py: 1.25,
              '&::placeholder': {
                color: 'text.secondary',
                opacity: 0.8,
              },
            },
          }}
        />
      </Box>

      {/* Error */}
      {searchError && (
        <Alert
          severity="error"
          sx={{
            mt: 1.5,
            borderRadius: 2,
            fontSize: '0.8125rem',
          }}
        >
          {searchError}
        </Alert>
      )}

      {/* Results Summary */}
      {searchResults && searchResults.length > 0 && (
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          sx={{
            mt: 1.5,
            py: 1,
            px: 1.5,
            borderRadius: 2,
            background: `linear-gradient(135deg, ${alpha('#6366f1', isDark ? 0.15 : 0.08)} 0%, ${alpha('#a855f7', isDark ? 0.1 : 0.05)} 100%)`,
            border: '1px solid',
            borderColor: alpha('#6366f1', 0.2),
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap" useFlexGap>
            <AutoAwesomeIcon sx={{ fontSize: 16, color: '#8b5cf6' }} />
            <Typography
              sx={{
                fontWeight: 600,
                color: 'text.primary',
                fontSize: '0.8125rem',
              }}
            >
              {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
            </Typography>

            {searchMetadata?.search_method && (
              <Chip
                label={searchMetadata.search_method}
                size="small"
                sx={{
                  fontSize: '0.625rem',
                  fontWeight: 600,
                  height: 20,
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  color: 'white',
                  '& .MuiChip-label': { px: 1 },
                }}
              />
            )}
            {searchMetadata?.semantic_query_used && (
              <Chip
                icon={<AIIcon sx={{ fontSize: 12, color: 'white !important' }} />}
                label="Semantic"
                size="small"
                sx={{
                  fontSize: '0.625rem',
                  fontWeight: 600,
                  height: 20,
                  background: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
                  color: 'white',
                  '& .MuiChip-icon': { color: 'white', ml: 0.5 },
                  '& .MuiChip-label': { px: 0.75 },
                }}
              />
            )}
          </Stack>
        </Box>
      )}

      {/* No Results */}
      {searchResults && searchResults.length === 0 && (
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          sx={{
            mt: 1.5,
            py: 1.5,
            px: 2,
            textAlign: 'center',
            borderRadius: 2,
            bgcolor: isDark
              ? alpha(theme.palette.background.paper, 0.5)
              : 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>
            No results for &quot;{searchQuery}&quot;
          </Typography>
        </Box>
      )}
    </Box>
  );
};

AISearchSection.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  searching: PropTypes.bool.isRequired,
  searchError: PropTypes.string.isRequired,
  searchResults: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      caption: PropTypes.string,
      verification_status: PropTypes.oneOf(['verified', 'disputed', 'pending', 'unverified']),
      fact_check_snippet: PropTypes.string,
      similarity_score: PropTypes.number,
    })
  ),
  searchMetadata: PropTypes.shape({
    search_method: PropTypes.string,
    structured_filters: PropTypes.object,
    semantic_query_used: PropTypes.bool,
    optimization_stats: PropTypes.object,
  }),
  onSearchChange: PropTypes.func.isRequired,
  onSearchSubmit: PropTypes.func.isRequired,
  onClearSearch: PropTypes.func.isRequired,
};

export default AISearchSection;
