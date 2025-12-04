import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Typography,
  TextField,
  IconButton,
  Stack,
  LinearProgress,
  styled,
  keyframes,
  Fab,
  useTheme,
  useMediaQuery,
  Collapse,
  Chip,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  Close as CloseIcon,
  Check as CheckIcon,
  CloudUpload as CloudUploadIcon,
  Send as SendIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { Spinner } from './feedback';

// ==================== ANIMATIONS ====================

const pulseGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.3), 0 0 40px rgba(236, 72, 153, 0.2);
  }
  50% {
    box-shadow: 0 0 30px rgba(139, 92, 246, 0.5), 0 0 60px rgba(236, 72, 153, 0.3);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const scaleIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

// ==================== STYLED COMPONENTS ====================

const StyledPageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  width: '100%',
  background: theme.palette.mode === 'dark'
    ? `linear-gradient(180deg, ${alpha(theme.palette.background.default, 1)} 0%, ${alpha(theme.palette.primary.dark, 0.05)} 100%)`
    : `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.05)} 100%)`,
  display: 'flex',
  position: 'relative',
  // Desktop: side by side layout
  [theme.breakpoints.up('md')]: {
    flexDirection: 'row',
  },
  // Mobile: single column, scrollable
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    paddingBottom: 140, // Space for FAB + bottom navbar (56px navbar + 80px FAB area)
  },
}));

const StyledSidePanel = styled(Box)(({ theme }) => ({
  flex: '0 0 55%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: theme.spacing(4),
  // Solid background for mobile performance
  background: theme.palette.background.paper,
  borderRight: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  position: 'relative',
  overflow: 'hidden',
  // Subtle gradient overlay
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '30%',
    background: `radial-gradient(ellipse at 50% 0%, ${alpha(theme.palette.primary.main, 0.08)} 0%, transparent 70%)`,
    pointerEvents: 'none',
  },
  [theme.breakpoints.down('md')]: {
    flex: 'none',
    minHeight: 'auto',
    padding: theme.spacing(2),
    borderRight: 'none',
    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  },
}));

const StyledRightPanel = styled(Box)(({ theme }) => ({
  flex: '0 0 45%',
  display: 'flex',
  flexDirection: 'column',
  padding: theme.spacing(4),
  background: theme.palette.background.default,
  overflowY: 'auto',
  [theme.breakpoints.down('md')]: {
    flex: 1,
    padding: theme.spacing(2),
    paddingBottom: theme.spacing(2),
  },
}));


const StyledMediaPreview = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'hasMedia' && prop !== 'isDragging',
})(({ theme, hasMedia, isDragging }) => ({
  width: '100%',
  maxWidth: 550,
  // Fixed height to prevent layout shift when uploading content
  height: 400,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: alpha(theme.palette.background.paper, 0.8),
  borderRadius: theme.spacing(3),
  overflow: 'hidden',
  position: 'relative',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  animation: `${scaleIn} 0.4s ease-out`,
  ...(hasMedia
    ? {
      border: `2px solid ${alpha(theme.palette.divider, 0.2)}`,
      boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.12)}`,
      [theme.breakpoints.down('md')]: {
        height: 320,
        borderRadius: theme.spacing(2),
      },
      [theme.breakpoints.down('sm')]: {
        height: 280,
      },
    }
    : {
      cursor: 'pointer',
      border: isDragging
        ? `3px solid ${theme.palette.primary.main}`
        : `2px dashed ${alpha(theme.palette.divider, 0.4)}`,
      '&:hover': {
        borderColor: theme.palette.primary.main,
        background: `linear-gradient(135deg,
            ${alpha(theme.palette.primary.main, 0.08)} 0%,
            ${alpha(theme.palette.secondary.main, 0.08)} 100%
          )`,
        transform: 'translateY(-4px)',
        boxShadow: `0 12px 40px ${alpha(theme.palette.primary.main, 0.2)}`,
      },
      [theme.breakpoints.down('md')]: {
        height: 320,
        borderRadius: theme.spacing(2),
      },
      [theme.breakpoints.down('sm')]: {
        height: 280,
      },
    }),
  ...(isDragging && {
    borderColor: theme.palette.primary.main,
    background: `linear-gradient(135deg,
      ${alpha(theme.palette.primary.main, 0.12)} 0%,
      ${alpha(theme.palette.secondary.main, 0.12)} 100%
    )`,
    animation: `${pulseGlow} 2s ease-in-out infinite`,
  }),
}));

const StyledRemoveButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  top: theme.spacing(1.5),
  right: theme.spacing(1.5),
  width: 36,
  height: 36,
  // Solid background for mobile performance
  background: theme.palette.background.paper,
  color: theme.palette.text.primary,
  border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  transition: 'background-color 0.15s ease, color 0.15s ease',
  '&:hover': {
    background: theme.palette.error.main,
    color: theme.palette.error.contrastText,
  },
  '&:active': {
    transform: 'scale(0.95)',
  },
  [theme.breakpoints.down('sm')]: {
    width: 32,
    height: 32,
    top: theme.spacing(1),
    right: theme.spacing(1),
  },
}));

const StyledEmptyStateIcon = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isDragging',
})(({ theme, isDragging }) => ({
  width: 72,
  height: 72,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  borderRadius: '50%',
  color: theme.palette.common.white,
  marginBottom: theme.spacing(2),
  boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.35)}`,
  animation: isDragging ? `${float} 2s ease-in-out infinite` : 'none',
  transition: 'transform 0.3s ease',
  [theme.breakpoints.down('sm')]: {
    width: 56,
    height: 56,
    '& svg': {
      fontSize: 28,
    },
  },
}));


const StyledCaptionField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: alpha(theme.palette.background.paper, 0.6),
    borderRadius: theme.spacing(2),
    transition: 'all 0.3s ease',
    // Fixed height with internal scrolling to prevent layout shift
    '& textarea': {
      height: '120px !important',
      maxHeight: '120px !important',
      overflow: 'auto !important',
      resize: 'none',
      [theme.breakpoints.down('sm')]: {
        height: '100px !important',
        maxHeight: '100px !important',
      },
    },
    '&:hover': {
      background: alpha(theme.palette.background.paper, 0.8),
      '& fieldset': {
        borderColor: theme.palette.primary.main,
      },
    },
    '&.Mui-focused': {
      background: theme.palette.background.paper,
      boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.15)}`,
      '& fieldset': {
        borderColor: theme.palette.primary.main,
        borderWidth: 2,
      },
    },
  },
}));



const StyledPublishFab = styled(Fab)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: theme.palette.common.white,
  boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
    transform: 'scale(1.05)',
    boxShadow: `0 8px 28px ${alpha(theme.palette.primary.main, 0.5)}`,
  },
  '&:active': {
    transform: 'scale(0.98)',
  },
  '&.Mui-disabled': {
    background: theme.palette.action.disabledBackground,
    color: theme.palette.action.disabled,
    boxShadow: 'none',
  },
}));

const StyledSectionLabel = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  color: theme.palette.text.primary,
  textTransform: 'uppercase',
  fontSize: '0.75rem',
  letterSpacing: '0.8px',
  marginBottom: theme.spacing(1),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  '&::before': {
    content: '""',
    width: 3,
    height: 14,
    borderRadius: 2,
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  },
}));

const StyledHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  marginBottom: theme.spacing(2),
  borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  animation: `${slideUp} 0.3s ease-out`,
  [theme.breakpoints.down('sm')]: {
    gap: theme.spacing(1.5),
    paddingBottom: theme.spacing(1.5),
    marginBottom: theme.spacing(1.5),
  },
}));

// ==================== MAIN COMPONENT ====================

const CreateContentForm = ({
  contentType,
  title,
  icon,
  emptyStateIcon,
  emptyStateText,
  placeholder,
  captionPlaceholder,
  hookResult
}) => {
  const {
    file,
    caption,
    setCaption,
    preview,
    loading,
    error,
    isPreProcessing,
    preProcessComplete,
    preProcessStatus,
    preProcessProgress,
    preProcessFailed,
    fileInputRef,
    handleFileChange,
    handleRemoveMedia,
    handleSubmit,
  } = hookResult;

  const [isDragging, setIsDragging] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isPost = contentType === 'post';

  // Drag and drop handlers
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      const event = {
        target: {
          files: droppedFiles
        }
      };
      handleFileChange(event);
    }
  };

  const canPublish = file && !loading && !isPreProcessing && !preProcessFailed;

  return (
    <StyledPageContainer>
      {/* Left Panel - Media Upload */}
      <StyledSidePanel>
        <Box sx={{ width: '100%', maxWidth: { xs: '100%', md: 550 }, px: { xs: 0, sm: 1 } }}>
          {/* Mobile-only compact header */}
          {isMobile && (
            <Box sx={{ mb: 2, textAlign: 'center' }}>
              <Typography
                variant="h6"
                fontWeight={700}
                sx={{
                  background: (theme) => `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {title}
              </Typography>
            </Box>
          )}

          {/* Desktop header */}
          {!isMobile && (
            <Box sx={{ mb: 3, textAlign: 'center' }}>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Upload your {isPost ? 'image' : 'video'} and add details
              </Typography>
            </Box>
          )}

          <StyledMediaPreview
            hasMedia={!!preview}
            isDragging={isDragging}
            onClick={() => !preview && fileInputRef.current?.click()}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            role={preview ? undefined : "button"}
            tabIndex={preview ? undefined : 0}
            onKeyDown={(e) => {
              if (!preview && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            aria-label={`Upload ${contentType} preview area`}
          >
            {preview ? (
              <>
                {isPost ? (
                  <Box
                    component="img"
                    src={preview}
                    alt="Preview"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                    }}
                  />
                ) : (
                  <Box
                    component="video"
                    src={preview}
                    controls
                    playsInline
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                    }}
                  />
                )}
                <StyledRemoveButton
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveMedia();
                  }}
                  size="small"
                  aria-label={`Remove ${contentType}`}
                >
                  <CloseIcon fontSize="small" />
                </StyledRemoveButton>
              </>
            ) : (
              <Stack spacing={1.5} alignItems="center" sx={{ p: { xs: 3, sm: 4 } }}>
                <StyledEmptyStateIcon isDragging={isDragging}>
                  {isDragging ? <CloudUploadIcon sx={{ fontSize: isSmallMobile ? 28 : 36 }} /> : emptyStateIcon}
                </StyledEmptyStateIcon>
                <Box
                  sx={{
                    textAlign: 'center',
                    color: 'text.secondary',
                    '& strong': {
                      display: 'block',
                      color: 'text.primary',
                      fontWeight: 700,
                      fontSize: { xs: '0.9375rem', sm: '1.0625rem' },
                      mb: 0.5,
                    },
                  }}
                >
                  {isDragging ? (
                    <strong>Drop your file here!</strong>
                  ) : (
                    emptyStateText
                  )}
                </Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: 'text.disabled',
                    fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                  }}
                >
                  {isMobile ? 'Tap to select' : 'or click to browse'}
                </Typography>
              </Stack>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept={isPost ? "image/*" : "video/*"}
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </StyledMediaPreview>
        </Box>
      </StyledSidePanel>

      {/* Right Panel - Form Controls */}
      <StyledRightPanel>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: { xs: 2, md: 3 },
          }}
        >
          {/* Header with icon - Desktop only */}
          {!isMobile && (
            <StyledHeader>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                  color: 'common.white',
                  boxShadow: (theme) => `0 4px 14px ${alpha(theme.palette.primary.main, 0.3)}`,
                }}
              >
                {icon}
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  {title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Fill in the details below
                </Typography>
              </Box>
            </StyledHeader>
          )}

          {/* Caption Field */}
          <Box sx={{ flex: isMobile ? 'none' : 1 }}>
            <StyledSectionLabel>
              Caption
            </StyledSectionLabel>
            <StyledCaptionField
              id="caption"
              multiline
              rows={5}
              fullWidth
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder={captionPlaceholder}
              variant="outlined"
              slotProps={{
                htmlInput: {
                  maxLength: 2200,
                  style: { overflow: 'auto' },
                },
              }}
            />
            <Typography
              variant="caption"
              color="text.disabled"
              sx={{ mt: 0.5, display: 'block', textAlign: 'right' }}
            >
              {caption.length}/2200
            </Typography>
          </Box>

          {/* Quick Tips - Collapsible on mobile */}
          <Box>
            <Box
              onClick={() => isMobile && setShowTips(!showTips)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: isMobile ? 'pointer' : 'default',
                mb: 1,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <InfoIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography
                  variant="caption"
                  fontWeight={600}
                  color="text.secondary"
                  sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}
                >
                  Quick Tips
                </Typography>
              </Box>
              {isMobile && (
                <IconButton size="small" sx={{ p: 0 }}>
                  {showTips ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
                </IconButton>
              )}
            </Box>

            <Collapse in={!isMobile || showTips}>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 1 }}>
                <Chip
                  icon={<CheckIcon sx={{ fontSize: '14px !important' }} />}
                  label={isPost ? 'Max 5MB' : 'Max 20MB'}
                  size="small"
                  variant="outlined"
                  sx={{
                    fontSize: '0.6875rem',
                    height: 26,
                    '& .MuiChip-icon': { color: 'success.main' },
                  }}
                />
                <Chip
                  icon={<CheckIcon sx={{ fontSize: '14px !important' }} />}
                  label="AI Moderation"
                  size="small"
                  variant="outlined"
                  sx={{
                    fontSize: '0.6875rem',
                    height: 26,
                    '& .MuiChip-icon': { color: 'success.main' },
                  }}
                />
                <Chip
                  icon={<CheckIcon sx={{ fontSize: '14px !important' }} />}
                  label="Fact Check"
                  size="small"
                  variant="outlined"
                  sx={{
                    fontSize: '0.6875rem',
                    height: 26,
                    '& .MuiChip-icon': { color: 'success.main' },
                  }}
                />
              </Stack>
            </Collapse>
          </Box>

          {/* Mobile Processing Snackbar - Fixed position */}
          {isPreProcessing && isMobile && (
            <Box
              sx={{
                position: 'fixed',
                bottom: 76,
                left: 12,
                right: 72,
                zIndex: 1049,
                bgcolor: 'info.main',
                borderRadius: 3,
                px: 1.5,
                py: 1,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%' }}>
                <Spinner size="xs" />
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.6875rem',
                    color: 'white',
                    flex: 1,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {preProcessStatus || placeholder}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.6875rem',
                    color: 'white',
                  }}
                >
                  {preProcessProgress}%
                </Typography>
              </Box>
            </Box>
          )}

          {/* Mobile Success Snackbar */}
          {preProcessComplete && !isPreProcessing && !preProcessFailed && isMobile && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                position: 'fixed',
                bottom: 76,
                left: 12,
                right: 72,
                zIndex: 1049,
                bgcolor: 'success.main',
                borderRadius: 3,
                px: 1.5,
                py: 1,
                height: 40,
                boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
              }}
            >
              <CheckIcon sx={{ fontSize: 14, color: 'white' }} />
              <Typography
                variant="caption"
                sx={{
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  color: 'white',
                }}
              >
                {preProcessStatus}
              </Typography>
            </Box>
          )}

          {/* Mobile Error Snackbar */}
          {error && isMobile && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                position: 'fixed',
                bottom: 76,
                left: 12,
                right: 72,
                zIndex: 1049,
                bgcolor: 'error.main',
                borderRadius: 3,
                px: 1.5,
                py: 1,
                height: 40,
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              }}
            >
              <CloseIcon sx={{ fontSize: 14, color: 'white' }} />
              <Typography
                variant="caption"
                sx={{
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  color: 'white',
                }}
              >
                {error}
              </Typography>
            </Box>
          )}

          {/* Desktop Publish Button with inline snackbar */}
          {!isMobile && (
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              pt: 2,
              borderTop: 1,
              borderColor: 'divider'
            }}>
              {/* Desktop Snackbar - inline with publish button */}
              <Box sx={{ flex: 1, maxWidth: '70%' }}>
                {/* Processing Snackbar */}
                {isPreProcessing && (
                  <Box
                    sx={{
                      bgcolor: (theme) => alpha(theme.palette.info.main, 0.1),
                      border: 1,
                      borderColor: 'info.main',
                      borderRadius: 2,
                      px: 2,
                      py: 1,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Spinner size="xs" />
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.8125rem',
                          color: 'info.main',
                          flex: 1,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {preProcessStatus || placeholder}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.8125rem',
                          color: 'info.main',
                        }}
                      >
                        {preProcessProgress}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={preProcessProgress}
                      sx={{ mt: 0.5, borderRadius: 1, height: 3 }}
                    />
                  </Box>
                )}

                {/* Success Snackbar */}
                {preProcessComplete && !isPreProcessing && !preProcessFailed && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      bgcolor: (theme) => alpha(theme.palette.success.main, 0.1),
                      border: 1,
                      borderColor: 'success.main',
                      borderRadius: 2,
                      px: 2,
                      py: 1,
                    }}
                  >
                    <CheckIcon sx={{ fontSize: 14, color: 'success.main' }} />
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        color: 'success.main',
                      }}
                    >
                      {preProcessStatus}
                    </Typography>
                  </Box>
                )}

                {/* Error Snackbar */}
                {error && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      bgcolor: (theme) => alpha(theme.palette.error.main, 0.1),
                      border: 2,
                      borderColor: 'error.main',
                      borderRadius: 2,
                      px: 2,
                      py: 1,
                    }}
                  >
                    <CloseIcon sx={{ fontSize: 14, color: 'error.main' }} />
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        color: 'error.main',
                      }}
                    >
                      {error}
                    </Typography>
                  </Box>
                )}
              </Box>

              {/* Publish Button - always on the right */}
              <StyledPublishFab
                variant="extended"
                type="submit"
                disabled={!canPublish}
                aria-label={loading ? 'Publishing...' : `Publish ${isPost ? 'Post' : 'Reel'}`}
              >
                {loading ? (
                  <Spinner size="sm" color="white" />
                ) : (
                  <>
                    <SendIcon sx={{ mr: 1 }} />
                    Publish
                  </>
                )}
              </StyledPublishFab>
            </Box>
          )}
        </Box>
      </StyledRightPanel>

      {/* Mobile FAB - Fixed position above bottom navbar, sized to match navbar icons */}
      {isMobile && (
        <Box
          sx={{
            position: 'fixed',
            bottom: 72, // 56px navbar + 16px spacing
            right: 16,
            zIndex: 1050,
            animation: `${slideUp} 0.4s ease-out 0.2s both`,
          }}
        >
          <StyledPublishFab
            type="submit"
            disabled={!canPublish}
            onClick={handleSubmit}
            size="medium"
            aria-label={loading ? 'Publishing...' : `Publish ${isPost ? 'Post' : 'Reel'}`}
            sx={{
              width: 48,
              height: 48,
              minHeight: 48,
            }}
          >
            {loading ? (
              <Spinner size="xs" color="white" />
            ) : (
              <SendIcon sx={{ fontSize: 22 }} />
            )}
          </StyledPublishFab>
        </Box>
      )}
    </StyledPageContainer>
  );
};

CreateContentForm.propTypes = {
  contentType: PropTypes.oneOf(['post', 'reel']).isRequired,
  title: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  emptyStateIcon: PropTypes.node.isRequired,
  emptyStateText: PropTypes.node.isRequired,
  placeholder: PropTypes.string.isRequired,
  captionPlaceholder: PropTypes.string.isRequired,
  hookResult: PropTypes.object.isRequired,
};

export default CreateContentForm;
