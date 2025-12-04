import { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  Dialog,
  Typography,
  Box,
  Button,
  Checkbox,
  Link,
  keyframes,
  styled,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  Lock as LockIcon,
  Verified as VerifiedIcon,
  Shield as ShieldIcon,
  AutoAwesome as AutoAwesomeIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

// ==================== ANIMATIONS ====================

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const floatStarOne = keyframes`
  0% {
    transform: translate3d(-30%, 30%, 0) scale(0.4);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  70% {
    opacity: 1;
  }
  100% {
    transform: translate3d(35%, -35%, 0) scale(1);
    opacity: 0;
  }
`;

const floatStarTwo = keyframes`
  0% {
    transform: translate3d(25%, -25%, 0) scale(0.5);
    opacity: 0;
  }
  25% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    transform: translate3d(-20%, 40%, 0) scale(0.9);
    opacity: 0;
  }
`;

// ==================== STYLED COMPONENTS ====================

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    width: '90vw',
    maxWidth: 700,
    height: 'auto',
    maxHeight: '90vh',
    borderRadius: theme.spacing(2),
    background: theme.palette.mode === 'dark'
      ? theme.palette.background.paper
      : '#FFFFFF',
    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    boxShadow: theme.palette.mode === 'dark'
      ? '0 24px 80px rgba(0, 0, 0, 0.6)'
      : '0 24px 80px rgba(0, 0, 0, 0.15)',
    animation: `${slideUp} 0.4s cubic-bezier(0.16, 1, 0.3, 1)`,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    margin: theme.spacing(2),
    [theme.breakpoints.down('sm')]: {
      width: '95vw',
      maxWidth: '95vw',
      margin: theme.spacing(1),
      borderRadius: theme.spacing(1.5),
      maxHeight: '95vh',
    },
  },
  '& .MuiBackdrop-root': {
    background: theme.palette.mode === 'dark'
      ? 'rgba(0, 0, 0, 0.85)'
      : 'rgba(0, 0, 0, 0.6)',
    backdropFilter: 'blur(8px)',
    animation: `${fadeIn} 0.3s ease-out`,
  },
}));

const GradientHeader = styled(Box)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha('#1a1a2e', 0.98)} 100%)`
    : `linear-gradient(135deg, ${alpha(theme.palette.grey[900], 0.95)} 0%, ${alpha(theme.palette.grey[800], 0.98)} 100%)`,
  padding: theme.spacing(2.5, 3),
  position: 'relative',
  overflow: 'hidden',
  flexShrink: 0,
  borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 50%, transparent 100%)`,
    pointerEvents: 'none',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

const HeaderContent = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  position: 'relative',
  zIndex: 1,
});

const HeaderIcon = styled(Box)(({ theme }) => ({
  width: 52,
  height: 52,
  borderRadius: 16,
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  padding: 8,
  background: 'transparent',
  overflow: 'visible',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 6,
    borderRadius: 12,
    background: alpha(theme.palette.common.black, 0.6),
    filter: 'blur(6px)',
    boxShadow: `0 0 20px ${alpha(theme.palette.common.black, 0.45)}`,
  },
  '& img': {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    position: 'relative',
    zIndex: 2,
  },
  [theme.breakpoints.down('sm')]: {
    width: 44,
    height: 44,
    borderRadius: 12,
    padding: 6,
    '&::before': {
      inset: 5,
      borderRadius: 10,
      filter: 'blur(4px)',
    },
  },
}));

const FloatingStars = styled('span')(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  zIndex: 3,
  '&::before, &::after': {
    content: '""',
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: `radial-gradient(circle, ${alpha(theme.palette.secondary.light, 0.9)} 0%, transparent 60%)`,
    boxShadow: `0 0 12px ${alpha(theme.palette.secondary.main, 0.9)}`,
    opacity: 0,
  },
  '&::before': {
    top: -6,
    left: '60%',
    animation: `${floatStarOne} 4s ease-in-out infinite`,
  },
  '&::after': {
    bottom: -4,
    right: '55%',
    animation: `${floatStarTwo} 4.5s ease-in-out infinite`,
    animationDelay: '1s',
  },
  [theme.breakpoints.down('sm')]: {
    '&::before, &::after': {
      width: 8,
      height: 8,
    },
  },
}));

const StyledContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  overflowY: 'auto',
  flex: 1,
  '&::-webkit-scrollbar': {
    width: 6,
  },
  '&::-webkit-scrollbar-track': {
    background: 'transparent',
  },
  '&::-webkit-scrollbar-thumb': {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
    borderRadius: 3,
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

const FeatureCard = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(1.5, 2),
  borderRadius: theme.spacing(1.5),
  background: theme.palette.mode === 'dark'
    ? alpha(theme.palette.primary.main, 0.08)
    : alpha(theme.palette.primary.main, 0.04),
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  transition: 'all 0.2s ease',
  '&:hover': {
    background: theme.palette.mode === 'dark'
      ? alpha(theme.palette.primary.main, 0.12)
      : alpha(theme.palette.primary.main, 0.08),
    transform: 'translateX(4px)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.25, 1.5),
    gap: theme.spacing(1.5),
  },
}));

const FeatureIcon = styled(Box)(({ theme }) => ({
  width: 36,
  height: 36,
  borderRadius: theme.spacing(1),
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
  [theme.breakpoints.down('sm')]: {
    width: 32,
    height: 32,
  },
}));

const PrivacySection = styled(Box)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? alpha(theme.palette.success.main, 0.08)
    : alpha(theme.palette.success.main, 0.05),
  borderRadius: theme.spacing(1.5),
  padding: theme.spacing(2),
  border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5),
  },
}));

const PrivacyItem = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  marginBottom: 8,
  '&:last-child': {
    marginBottom: 0,
  },
});

const StyledFooter = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 3),
  borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  background: theme.palette.mode === 'dark'
    ? alpha(theme.palette.background.paper, 0.5)
    : alpha(theme.palette.grey[50], 0.8),
  flexShrink: 0,
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5, 2),
  },
}));

const GradientButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: '#FFFFFF',
  fontWeight: 600,
  padding: theme.spacing(1.25, 3),
  borderRadius: theme.spacing(1),
  fontSize: '0.9375rem',
  textTransform: 'none',
  boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.4)}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
    transform: 'translateY(-2px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.5)}`,
  },
  '&:active': {
    transform: 'translateY(0) scale(0.98)',
  },
  '&.Mui-disabled': {
    background: theme.palette.mode === 'dark'
      ? alpha(theme.palette.grey[700], 0.5)
      : alpha(theme.palette.grey[300], 0.8),
    color: theme.palette.text.disabled,
    boxShadow: 'none',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1, 2),
    fontSize: '0.875rem',
  },
}));

const StyledCheckbox = styled(Checkbox)(({ theme }) => ({
  padding: theme.spacing(0.5),
  color: theme.palette.primary.main,
  '&.Mui-checked': {
    color: theme.palette.primary.main,
  },
  '& .MuiSvgIcon-root': {
    fontSize: 20,
  },
}));

// ==================== COMPONENT ====================

const AIConsentModal = ({ isOpen, onAccept }) => {
  const [understood, setUnderstood] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const features = [
    {
      icon: <VerifiedIcon sx={{ color: '#fff', fontSize: isMobile ? 16 : 18 }} />,
      title: 'AI Fact-Checking',
      description: 'Verify claims in real-time',
    },
    {
      icon: <ShieldIcon sx={{ color: '#fff', fontSize: isMobile ? 16 : 18 }} />,
      title: 'Smart Moderation',
      description: 'Safe & respectful community',
    },
    {
      icon: <AutoAwesomeIcon sx={{ color: '#fff', fontSize: isMobile ? 16 : 18 }} />,
      title: 'AI Assistance',
      description: 'Intelligent suggestions',
    },
  ];

  const privacyPoints = [
    'Your identity stays private, always',
    'Content analyzed, never stored',
    'End-to-end encryption',
    'You own your data',
  ];

  return (
    <StyledDialog
      open={isOpen}
      onClose={() => { }}
      maxWidth={false}
    >
      {/* Gradient Header - Compact */}
      <GradientHeader>
        <HeaderContent>
          <HeaderIcon>
            <FloatingStars />
            <img src="/icons/icon-source.svg" alt="D.E.M.N" />
          </HeaderIcon>
          <Box>
            <Typography
              variant="h6"
              sx={{
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: { xs: '1.125rem', sm: '1.25rem' },
                lineHeight: 1.2,
              }}
            >
              Welcome to D.E.M.N
            </Typography>
            <Typography
              variant="body2"
              sx={(theme) => ({
                background: `linear-gradient(90deg, ${theme.palette.primary.light} 0%, ${theme.palette.secondary.light} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontSize: { xs: '0.75rem', sm: '0.8125rem' },
                mt: 0.25,
                fontWeight: 500,
              })}
            >
              Where Truth Meets Social Media
            </Typography>
          </Box>
        </HeaderContent>
      </GradientHeader>

      {/* Content */}
      <StyledContent>
        {/* Features - Grid layout on larger screens */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: { xs: 1.5, sm: 2 },
            mb: 2.5,
          }}
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title}>
              <FeatureIcon>{feature.icon}</FeatureIcon>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                    fontSize: { xs: '0.8125rem', sm: '0.875rem' },
                    lineHeight: 1.3,
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                    lineHeight: 1.4,
                    display: { xs: 'none', sm: 'block' },
                  }}
                >
                  {feature.description}
                </Typography>
              </Box>
            </FeatureCard>
          ))}
        </Box>

        {/* Privacy Section */}
        <PrivacySection>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <LockIcon sx={{ color: 'success.main', fontSize: 18 }} />
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 600,
                color: 'success.main',
                fontSize: { xs: '0.8125rem', sm: '0.875rem' },
              }}
            >
              Privacy First, Always
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: { xs: 0.75, sm: 1 },
            }}
          >
            {privacyPoints.map((point) => (
              <PrivacyItem key={point}>
                <CheckCircleIcon
                  sx={{
                    color: 'success.main',
                    fontSize: 14,
                    flexShrink: 0,
                  }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                    lineHeight: 1.3,
                  }}
                >
                  {point}
                </Typography>
              </PrivacyItem>
            ))}
          </Box>
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              mt: 1.5,
              color: 'text.disabled',
              fontSize: '0.625rem',
            }}
          >
            Learn more in our{' '}
            <Link
              component={RouterLink}
              to="/privacy"
              target="_blank"
              sx={{
                color: 'primary.main',
                textDecoration: 'none',
                fontWeight: 500,
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              Privacy Policy
            </Link>
          </Typography>
        </PrivacySection>

        {/* Checkbox - Properly aligned */}
        <Box
          sx={{
            mt: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <StyledCheckbox
            checked={understood}
            onChange={(e) => setUnderstood(e.target.checked)}
            id="consent-checkbox"
          />
          <Typography
            component="label"
            htmlFor="consent-checkbox"
            variant="body2"
            sx={{
              color: 'text.primary',
              fontSize: { xs: '0.75rem', sm: '0.8125rem' },
              lineHeight: 1.4,
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            I agree to D.E.M.N&apos;s AI-powered features and Privacy Policy
          </Typography>
        </Box>
      </StyledContent>

      {/* Footer */}
      <StyledFooter>
        <GradientButton
          fullWidth
          onClick={onAccept}
          disabled={!understood}
        >
          Accept & Continue
        </GradientButton>
      </StyledFooter>
    </StyledDialog>
  );
};

AIConsentModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onAccept: PropTypes.func.isRequired,
};

export default AIConsentModal;