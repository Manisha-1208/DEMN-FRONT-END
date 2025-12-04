import PropTypes from 'prop-types';
import { Link as RouterLink } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  Avatar,
  Link,
  IconButton,
  useMediaQuery,
  useTheme,
  styled,
  keyframes,
  alpha,
} from '@mui/material';
import { Close as CloseIcon, Image as ImageIcon } from '@mui/icons-material';
import { BACKEND_URL } from '../../services/api';
import MobileBottomSheet from '../mobile/MobileBottomSheet';

// ==================== AI-VIBE ANIMATIONS ====================

const glowPulse = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.3), 0 0 40px rgba(59, 130, 246, 0.2);
  }
  50% {
    box-shadow: 0 0 30px rgba(139, 92, 246, 0.5), 0 0 60px rgba(59, 130, 246, 0.3);
  }
`;

const shimmerFlow = keyframes`
  0% {
    background-position: -200% center;
  }
  100% {
    background-position: 200% center;
  }
`;

const floatIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const imageReveal = keyframes`
  from {
    opacity: 0;
    transform: scale(0.92);
    filter: blur(10px);
  }
  to {
    opacity: 1;
    transform: scale(1);
    filter: blur(0);
  }
`;

const gradientShift = keyframes`
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
`;

// ==================== STYLED COMPONENTS ====================

const MobileMediaContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  minHeight: '50vh',
  maxHeight: '60vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  borderRadius: '20px 20px 0 0',
  background: theme.palette.mode === 'dark'
    ? `linear-gradient(180deg, ${alpha('#000', 0.6)} 0%, ${alpha(theme.palette.background.paper, 0.8)} 100%)`
    : `linear-gradient(180deg, ${alpha('#fff', 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`,
  // AI-inspired gradient overlay
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(135deg,
      ${alpha(theme.palette.primary.main, 0.1)} 0%,
      ${alpha(theme.palette.secondary.main, 0.08)} 25%,
      ${alpha(theme.palette.info.main, 0.06)} 50%,
      ${alpha(theme.palette.primary.main, 0.08)} 75%,
      ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
    backgroundSize: '400% 400%',
    animation: `${gradientShift} 8s ease infinite`,
    opacity: 0.5,
    pointerEvents: 'none',
  },
  // Shimmer effect on top edge
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: `linear-gradient(90deg,
      transparent 0%,
      ${theme.palette.primary.main} 25%,
      ${theme.palette.secondary.main} 50%,
      ${theme.palette.info.main} 75%,
      transparent 100%)`,
    backgroundSize: '200% 100%',
    animation: `${shimmerFlow} 2s linear infinite`,
    opacity: 0.8,
  },
}));

const AnimatedMedia = styled(Box)(({ theme }) => ({
  maxWidth: '100%',
  maxHeight: '100%',
  objectFit: 'contain',
  borderRadius: 12,
  animation: `${imageReveal} 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)`,
  position: 'relative',
  zIndex: 1,
  boxShadow: theme.palette.mode === 'dark'
    ? `0 8px 32px ${alpha('#000', 0.4)}, 0 0 20px ${alpha(theme.palette.primary.main, 0.2)}`
    : `0 8px 32px ${alpha('#000', 0.15)}, 0 0 20px ${alpha(theme.palette.primary.main, 0.15)}`,
}));

const MobileInfoContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3, 2.5),
  animation: `${floatIn} 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both`,
  position: 'relative',
  // Subtle gradient background
  background: theme.palette.mode === 'dark'
    ? `linear-gradient(180deg,
        ${alpha(theme.palette.background.paper, 0.6)} 0%,
        ${alpha(theme.palette.background.paper, 0.95)} 100%)`
    : `linear-gradient(180deg,
        ${alpha('#fff', 0.8)} 0%,
        ${alpha(theme.palette.background.paper, 1)} 100%)`,
  backdropFilter: 'blur(10px)',
}));

const AuthorSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(2),
  padding: theme.spacing(1.5),
  borderRadius: 16,
  background: theme.palette.mode === 'dark'
    ? alpha(theme.palette.background.default, 0.6)
    : alpha('#fff', 0.8),
  border: `1px solid ${alpha(theme.palette.divider, 0.3)}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    background: theme.palette.mode === 'dark'
      ? alpha(theme.palette.background.default, 0.8)
      : alpha('#fff', 1),
    borderColor: alpha(theme.palette.primary.main, 0.3),
    transform: 'translateY(-2px)',
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: 44,
  height: 44,
  border: `2.5px solid ${theme.palette.primary.main}`,
  boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.2)}`,
  animation: `${glowPulse} 3s ease-in-out infinite`,
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: theme.palette.common.white,
  fontSize: '1.1rem',
  fontWeight: 700,
}));

const CaptionContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 16,
  background: theme.palette.mode === 'dark'
    ? `linear-gradient(135deg,
        ${alpha(theme.palette.background.default, 0.4)} 0%,
        ${alpha(theme.palette.background.default, 0.2)} 100%)`
    : `linear-gradient(135deg,
        ${alpha('#f8f9fa', 0.8)} 0%,
        ${alpha('#ffffff', 0.6)} 100%)`,
  border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
  position: 'relative',
  overflow: 'hidden',
  // Subtle shimmer on hover
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: `linear-gradient(90deg, transparent, ${alpha(theme.palette.primary.main, 0.08)}, transparent)`,
    transition: 'left 0.6s ease',
  },
  '&:hover::before': {
    left: '100%',
  },
}));

const PostModal = ({ isOpen, onClose, item, isPost }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Mobile Bottom Sheet View with AI-Vibe Animations
  if (isMobile) {
    return (
      <MobileBottomSheet
        open={isOpen}
        onOpen={() => {}}
        onClose={onClose}
        title="Post"
        titleIcon={<ImageIcon />}
        showCloseButton={true}
        showDragHandle={true}
        fullHeight={true}
        maxHeight="95vh"
        contentSx={{ p: 0 }}
      >
        {/* Media Container with AI Animations */}
        <MobileMediaContainer>
          {isPost && item.image_url && (
            <AnimatedMedia
              component="img"
              src={`${BACKEND_URL}${item.image_url}`}
              alt="Post"
              loading="lazy"
            />
          )}
          {!isPost && item.video_url && (
            <AnimatedMedia
              component="video"
              src={`${BACKEND_URL}${item.video_url}`}
              controls
              autoPlay
              muted
              playsInline
              sx={{
                width: '100%',
                height: '100%',
              }}
            />
          )}
        </MobileMediaContainer>

        {/* Post Info with Animated Entrance */}
        <MobileInfoContainer>
          {/* Author Section with Glow Effect */}
          <AuthorSection
            component={RouterLink}
            to={`/profile/${item.author.username}`}
            sx={{ textDecoration: 'none' }}
          >
            <StyledAvatar
              src={item.author.profile_picture ? `${BACKEND_URL}${item.author.profile_picture}` : undefined}
            >
              {!item.author.profile_picture && item.author.username.charAt(0).toUpperCase()}
            </StyledAvatar>
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 700,
                  color: 'text.primary',
                  fontSize: '0.9375rem',
                  letterSpacing: '-0.01em',
                }}
              >
                {item.author.username}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.75rem',
                }}
              >
                View profile
              </Typography>
            </Box>
          </AuthorSection>

          {/* Caption with Shimmer Effect */}
          {item.caption && (
            <CaptionContainer>
              <Typography
                sx={{
                  fontSize: '0.9375rem',
                  lineHeight: 1.7,
                  color: 'text.primary',
                  wordBreak: 'break-word',
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontWeight: 700,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {item.author.username}
                </Typography>
                {' '}
                <Typography component="span">
                  {item.caption}
                </Typography>
              </Typography>
            </CaptionContainer>
          )}
        </MobileInfoContainer>
      </MobileBottomSheet>
    );
  }

  // Desktop Dialog View (Original)
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          m: 2,
        },
      }}
      sx={{
        '& .MuiBackdrop-root': {
          backdropFilter: 'blur(4px)',
        },
      }}
    >
      {/* Close Button */}
      <IconButton
        aria-label="Close dialog"
        onClick={onClose}
        sx={{
          position: 'absolute',
          right: 8,
          top: 8,
          color: 'text.secondary',
          opacity: 0.7,
          zIndex: 1,
          '&:hover': {
            opacity: 1,
            bgcolor: 'action.hover',
          },
        }}
      >
        <CloseIcon />
      </IconButton>

      <DialogContent sx={{ p: 0 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            minHeight: '70vh',
            maxHeight: '90vh',
          }}
        >
          <Box
            sx={{
              flex: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: (theme) => theme.palette.mode === 'dark' ? 'background.default' : 'background.paper',
              overflow: 'hidden',
              borderRight: (theme) => `1px solid ${theme.palette.divider}`,
            }}
          >
            {isPost && item.image_url && (
              <Box
                component="img"
                src={`${BACKEND_URL}${item.image_url}`}
                alt="Post"
                loading="lazy"
                sx={{
                  maxWidth: '100%',
                  maxHeight: '80vh',
                  objectFit: 'contain',
                }}
              />
            )}
            {!isPost && item.video_url && (
              <Box
                component="video"
                src={`${BACKEND_URL}${item.video_url}`}
                controls
                autoPlay
                muted
                playsInline
                sx={{
                  maxWidth: '100%',
                  maxHeight: '80vh',
                  objectFit: 'contain',
                }}
              />
            )}
          </Box>
          <Box
            sx={{
              flex: 1,
              maxWidth: 400,
              p: 2,
              borderLeft: (theme) => `1px solid ${theme.palette.divider}`,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              sx={{
                pb: 2,
                borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
              }}
            >
              <Link
                component={RouterLink}
                to={`/profile/${item.author.username}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.25,
                  textDecoration: 'none',
                }}
              >
                <Avatar
                  src={item.author.profile_picture ? `${BACKEND_URL}${item.author.profile_picture}` : undefined}
                  sx={{
                    width: 32,
                    height: 32,
                    border: (theme) => `2px solid ${theme.palette.divider}`,
                    bgcolor: 'primary.main',
                    color: 'white',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                  }}
                >
                  {!item.author.profile_picture && item.author.username.charAt(0).toUpperCase()}
                </Avatar>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                    fontSize: '0.8125rem',
                  }}
                >
                  {item.author.username}
                </Typography>
              </Link>
            </Box>
            {item.caption && (
              <Box
                sx={{
                  p: 2,
                  flex: 1,
                  overflowY: 'auto',
                  fontSize: '0.875rem',
                  lineHeight: 1.6,
                  color: 'text.primary',
                }}
              >
                <Typography component="span" sx={{ fontWeight: 600 }}>
                  {item.author.username}
                </Typography>{' '}
                <Typography component="span">{item.caption}</Typography>
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

PostModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  item: PropTypes.object.isRequired,
  isPost: PropTypes.bool.isRequired,
};

export default PostModal;
