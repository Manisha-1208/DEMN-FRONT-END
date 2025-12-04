import { useState } from 'react';
import { Typography, Box, Accordion, AccordionSummary, AccordionDetails, alpha, useTheme } from '@mui/material';
import {
  CheckCircle as VerifiedIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Help as HelpIcon,
  Person as PersonIcon,
  Block as BlockIcon,
  ExpandMore as ExpandMoreIcon,
  Verified as VerifiedBadgeIcon,
  GppMaybe as UnverifiedBadgeIcon,
  GppBad as DisputedBadgeIcon,
} from '@mui/icons-material';

/* eslint-disable react-refresh/only-export-components */

// Truncated Text Component with enhanced styling
export const TruncatedText = ({ text, maxLength = 150 }) => {
  const [expanded, setExpanded] = useState(false);
  const theme = useTheme();

  if (!text) return <Typography color="text.secondary" sx={{ fontStyle: 'italic' }}>N/A</Typography>;
  if (text.length <= maxLength)
    return <Typography sx={{ lineHeight: 1.7, color: 'text.primary' }}>{text}</Typography>;

  const firstPart = text.substring(0, maxLength);
  const secondPart = text.substring(maxLength);

  return (
    <Accordion
      elevation={0}
      disableGutters
      expanded={expanded}
      onChange={() => setExpanded(!expanded)}
      sx={{
        bgcolor: 'transparent',
        '&:before': { display: 'none' },
        background: 'transparent'
      }}
    >
      <AccordionSummary
        expandIcon={
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: '50%',
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, 0.2),
              },
            }}
          >
            <ExpandMoreIcon sx={{ fontSize: 18, color: 'primary.main' }} />
          </Box>
        }
        sx={{
          padding: 0,
          minHeight: 'unset',
          '& .MuiAccordionSummary-content': {
            margin: 0,
            marginRight: 1,
          },
          '& .MuiAccordionSummary-expandIconWrapper': {
            alignSelf: 'flex-start',
            marginTop: '4px',
            transition: 'transform 0.3s ease',
            '&.Mui-expanded': {
              transform: 'rotate(180deg)',
            },
          }
        }}
      >
        <Typography sx={{ lineHeight: 1.7, color: 'text.primary' }}>
          {firstPart}
          {!expanded && (
            <Typography
              component="span"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              ...
            </Typography>
          )}
        </Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ padding: 0, paddingTop: 0.5 }}>
        <Typography sx={{ lineHeight: 1.7, color: 'text.primary' }}>{secondPart}</Typography>
      </AccordionDetails>
    </Accordion>
  );
};

// Enhanced Verification Badge with gradient backgrounds
export const renderVerificationBadge = (status, size = 'medium') => {
  const badges = {
    verified: {
      text: 'Verified',
      icon: VerifiedBadgeIcon,
      bgGradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      color: '#fff',
    },
    disputed: {
      text: 'Disputed',
      icon: DisputedBadgeIcon,
      bgGradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
      color: '#fff',
    },
    unverified: {
      text: 'Unverified',
      icon: UnverifiedBadgeIcon,
      bgGradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      color: '#fff',
    },
    no_claims: {
      text: 'No Claims',
      icon: VerifiedBadgeIcon,
      bgGradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      color: '#fff',
    },
    personal: {
      text: 'Personal',
      icon: PersonIcon,
      bgGradient: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
      color: '#fff',
    },
    context_mismatch: {
      text: 'Mismatch',
      icon: BlockIcon,
      bgGradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
      color: '#fff',
    },
    flagged: {
      text: 'Flagged',
      icon: ErrorIcon,
      bgGradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
      color: '#fff',
    },
    not_applicable: {
      text: 'N/A',
      icon: InfoIcon,
      bgGradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      color: '#fff',
    },
  };
  const badge = badges[status] || badges.unverified;
  const IconComponent = badge.icon;

  const isLarge = size === 'large';

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isLarge ? 1 : 0.75,
        background: badge.bgGradient,
        color: badge.color,
        padding: isLarge ? '8px 16px' : '5px 12px',
        borderRadius: isLarge ? 3 : 2,
        fontWeight: 700,
        fontSize: isLarge ? '0.875rem' : '0.75rem',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        transition: 'all 0.2s ease',
        '&:hover': {
          transform: 'translateY(-1px)',
          boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
        },
      }}
    >
      <IconComponent sx={{ fontSize: isLarge ? 18 : 14 }} />
      {badge.text}
    </Box>
  );
};

// Get Status Icon
export const getStatusIcon = (status) => {
  const icons = {
    verified: VerifiedIcon,
    disputed: ErrorIcon,
    unverified: WarningIcon,
    no_claims: InfoIcon,
    personal: PersonIcon,
    context_mismatch: BlockIcon,
    flagged: ErrorIcon,
    not_applicable: InfoIcon,
  };
  return icons[status] || HelpIcon;
};

// Calculate Risk Score with enhanced colors
export const calculateRiskScore = (factCheck) => {
  if (!factCheck.verification_results || factCheck.verification_results.length === 0) {
    return { score: 0, label: 'No Risk', color: 'success.main' };
  }

  let riskPoints = 0;

  factCheck.verification_results.forEach((result) => {
    if (result.issue) {
      // Context mismatch - high risk
      riskPoints += result.severity === 'high' ? 40 : 25;
    } else if (result.verification) {
      const status = result.verification.status;
      if (status === 'disputed') {
        riskPoints += 30;
      } else if (status === 'unverified') {
        riskPoints += 15;
      }
    }
  });

  // Cap at 100
  const score = Math.min(100, Math.round(riskPoints));

  let label, color;
  if (score <= 20) {
    label = 'Low Risk';
    color = 'success.main';
  } else if (score <= 50) {
    label = 'Medium Risk';
    color = 'warning.main';
  } else {
    label = 'High Risk';
    color = 'error.main';
  }

  return { score, label, color };
};

// Update Feed Cache (for optimistic updates)
export const updateFeedCache = (queryClient, newItem) => {
  queryClient.setQueryData(['feed'], (oldData) => {
    if (!oldData || !oldData.pages) return undefined;

    const newPages = [...oldData.pages];

    if (newPages.length > 0) {
      const firstPage = newPages[0];
      newPages[0] = {
        ...firstPage,
        feed: [newItem, ...(firstPage.feed || [])],
      };
    }

    return {
      ...oldData,
      pages: newPages,
    };
  });
};