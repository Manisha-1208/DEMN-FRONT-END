import { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Typography,
  IconButton,
  Chip,
  Link,
  alpha,
  useMediaQuery,
  useTheme as useMuiTheme,
  Tooltip,
  Divider,
} from '@mui/material';
import {
  Close as CloseIcon,
  Link as LinkIcon,
  FormatQuote as FormatQuoteIcon,
  TextIncrease as TextIncreaseIcon,
  TextDecrease as TextDecreaseIcon,
  AutoAwesome as AIIcon,
} from '@mui/icons-material';
import { MobileBottomSheet } from '../mobile';

const FactCheckModal = ({ isOpen, onClose, factCheck, renderVerificationBadge }) => {
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));

  // Font Scale Engine
  const [fontLevel, setFontLevel] = useState(1);

  const fontConfig = useMemo(() => {
    const scales = [
      { body: '0.875rem', h3: '1.125rem', height: 1.6 },
      { body: '1rem', h3: '1.25rem', height: 1.7 },
      { body: '1.125rem', h3: '1.5rem', height: 1.8 },
      { body: '1.25rem', h3: '1.75rem', height: 1.9 },
    ];
    return scales[fontLevel];
  }, [fontLevel]);

  // Global Theme Mapping
  const currentTheme = useMemo(() => ({
    bg: muiTheme.palette.background.paper,
    paper: muiTheme.palette.background.default,
    paperAlt: alpha(muiTheme.palette.action.hover, 0.1),
    text: muiTheme.palette.text.primary,
    textSecondary: muiTheme.palette.text.secondary,
    accent: muiTheme.palette.primary.main,
    accentSecondary: muiTheme.palette.secondary.main,
    border: muiTheme.palette.divider,
    quoteBg: alpha(muiTheme.palette.primary.main, 0.06),
    sourceBg: alpha(muiTheme.palette.primary.main, 0.08),
    sourceBorder: alpha(muiTheme.palette.primary.main, 0.2),
    fontFamily: '"Georgia", "Times New Roman", serif',
  }), [muiTheme]);

  const handleFontChange = (delta) => {
    setFontLevel((prev) => Math.min(Math.max(prev + delta, 0), 3));
  };

  // Reader Controls Component (Font size only)
  const ReaderControls = () => (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        bgcolor: currentTheme.paper,
        p: 0.5,
        borderRadius: '50px',
        border: `1.5px solid ${currentTheme.border}`,
      }}
    >
      <Tooltip title="Smaller">
        <IconButton
          size="small"
          onClick={() => handleFontChange(-1)}
          disabled={fontLevel === 0}
          sx={{
            color: currentTheme.textSecondary,
            '&:hover': { bgcolor: currentTheme.paperAlt },
            '&.Mui-disabled': { color: alpha(currentTheme.textSecondary, 0.3) },
          }}
        >
          <TextDecreaseIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Larger">
        <IconButton
          size="small"
          onClick={() => handleFontChange(1)}
          disabled={fontLevel === 3}
          sx={{
            color: currentTheme.textSecondary,
            '&:hover': { bgcolor: currentTheme.paperAlt },
            '&.Mui-disabled': { color: alpha(currentTheme.textSecondary, 0.3) },
          }}
        >
          <TextIncreaseIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Box>
  );

  // Main Content Component
  const FactCheckContent = () => (
    <Box sx={{ bgcolor: currentTheme.bg, color: currentTheme.text, minHeight: '100%' }}>
      {factCheck ? (
        <Box
          sx={{
            maxWidth: '720px',
            mx: 'auto',
            px: { xs: 2, sm: 3 },
            py: { xs: 3, sm: 5 },
          }}
        >
          {/* Verdict Banner */}
          <Box sx={{ mb: { xs: 4, sm: 6 }, textAlign: 'center' }}>
            <Box sx={{ display: 'inline-flex', mb: 2 }}>
              {renderVerificationBadge(factCheck.status || 'unverified')}
            </Box>
            {factCheck.verified_at && (
              <Typography
                variant="body2"
                sx={{
                  color: currentTheme.textSecondary,
                  mt: 2,
                  fontFamily: 'Inter, sans-serif',
                  fontSize: { xs: '0.75rem', sm: '0.875rem' },
                }}
              >
                Verified on {(() => {
                  if (!factCheck.verified_at) return 'N/A';
                  const normalizedTimestamp = factCheck.verified_at.endsWith('Z')
                    ? factCheck.verified_at
                    : factCheck.verified_at.includes('T')
                      ? `${factCheck.verified_at}Z`
                      : factCheck.verified_at;
                  const date = new Date(normalizedTimestamp);
                  if (isNaN(date.getTime())) return 'N/A';
                  return date.toLocaleDateString(undefined, {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  });
                })()}
              </Typography>
            )}
          </Box>

          {/* Verification Results */}
          {factCheck.verification_results?.map((result, idx) => {
            const isMismatch = !result.verification;

            return (
              <Box key={idx} component="article" sx={{ mb: { xs: 5, sm: 8 } }}>
                {/* Claim Section */}
                <Box sx={{ mb: 3, position: 'relative' }}>
                  <FormatQuoteIcon
                    sx={{
                      fontSize: { xs: 28, sm: 40 },
                      color: currentTheme.accent,
                      opacity: 0.2,
                      position: 'absolute',
                      left: { xs: -10, sm: -20 },
                      top: { xs: -8, sm: -15 },
                    }}
                  />
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: fontConfig.h3,
                      fontWeight: 700,
                      color: currentTheme.text,
                      lineHeight: 1.3,
                      mb: 1,
                      fontFamily: currentTheme.fontFamily,
                      pl: { xs: 2, sm: 0 },
                    }}
                  >
                    {isMismatch ? "Context Mismatch Detected" : `Claim: ${result.claim?.claim}`}
                  </Typography>

                  {/* Tags */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2, pl: { xs: 2, sm: 0 } }}>
                    {!isMismatch && result.claim?.type && (
                      <Chip
                        label={result.claim.type.toUpperCase()}
                        size="small"
                        sx={{
                          bgcolor: currentTheme.sourceBg,
                          color: currentTheme.accent,
                          fontWeight: 700,
                          fontSize: '0.65rem',
                          border: `1px solid ${currentTheme.sourceBorder}`,
                          letterSpacing: '0.05em',
                        }}
                      />
                    )}
                    {result.severity && (
                      <Chip
                        label={`RISK: ${result.severity.toUpperCase()}`}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.65rem',
                          letterSpacing: '0.05em',
                          bgcolor: result.severity === 'high'
                            ? alpha(muiTheme.palette.error.main, 0.15)
                            : alpha(muiTheme.palette.warning.main, 0.15),
                          color: result.severity === 'high'
                            ? muiTheme.palette.error.main
                            : muiTheme.palette.warning.main,
                          border: `1px solid ${result.severity === 'high'
                            ? alpha(muiTheme.palette.error.main, 0.3)
                            : alpha(muiTheme.palette.warning.main, 0.3)}`,
                        }}
                      />
                    )}
                  </Box>
                </Box>

                {/* Analysis Body */}
                <Box
                  sx={{
                    pl: { xs: 2, sm: 3 },
                    borderLeft: `3px solid ${isMismatch ? muiTheme.palette.error.main : muiTheme.palette.success.main}`,
                  }}
                >
                  {/* Key Finding */}
                  <Box
                    sx={{
                      bgcolor: currentTheme.paper,
                      p: { xs: 2.5, sm: 3 },
                      borderRadius: 3,
                      mb: 3,
                      border: `1px solid ${currentTheme.border}`,
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: isMismatch
                          ? `linear-gradient(90deg, ${muiTheme.palette.error.main}, ${muiTheme.palette.error.light})`
                          : `linear-gradient(90deg, ${muiTheme.palette.success.main}, ${muiTheme.palette.success.light})`,
                      },
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: isMismatch ? muiTheme.palette.error.main : muiTheme.palette.success.main,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        mb: 1.5,
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.7rem',
                      }}
                    >
                      {isMismatch ? "The Issue" : "The Facts"}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: fontConfig.body,
                        fontWeight: 500,
                        color: currentTheme.text,
                        lineHeight: fontConfig.height,
                        fontFamily: currentTheme.fontFamily,
                      }}
                    >
                      {isMismatch
                        ? result.explanation
                        : result.verification?.verified_info || result.verification?.explanation}
                    </Typography>
                  </Box>

                  {/* Explanation */}
                  {!isMismatch && result.verification?.explanation && (
                    <Typography
                      sx={{
                        fontSize: fontConfig.body,
                        color: currentTheme.text,
                        lineHeight: fontConfig.height,
                        mb: 3,
                        opacity: 0.9,
                        fontFamily: currentTheme.fontFamily,
                      }}
                    >
                      {result.verification.explanation}
                    </Typography>
                  )}

                  {/* Sources */}
                  {!isMismatch && result.verification?.sources?.length > 0 && (
                    <Box sx={{ mt: 3, pt: 2.5, borderTop: `1px dashed ${currentTheme.border}` }}>
                      <Typography
                        variant="caption"
                        sx={{
                          color: currentTheme.textSecondary,
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          mb: 2,
                          display: 'block',
                          fontSize: '0.7rem',
                          letterSpacing: '0.1em',
                        }}
                      >
                        Sources
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                        {result.verification.sources.map((source, sIdx) => (
                          source.url ? (
                            <Link
                              key={sIdx}
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              underline="none"
                              sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 0.5,
                                px: 1.5,
                                py: 0.75,
                                borderRadius: '8px',
                                bgcolor: currentTheme.sourceBg,
                                color: currentTheme.accent,
                                fontSize: '0.8125rem',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 600,
                                border: `1.5px solid ${currentTheme.sourceBorder}`,
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                  bgcolor: currentTheme.paperAlt,
                                  borderColor: currentTheme.accent,
                                  transform: 'translateY(-2px)',
                                  boxShadow: `0 4px 12px ${alpha(currentTheme.accent, 0.2)}`,
                                },
                                '&:active': {
                                  transform: 'translateY(0)',
                                },
                              }}
                            >
                              <LinkIcon sx={{ fontSize: 14, color: currentTheme.accent }} />
                              {source.name}
                            </Link>
                          ) : (
                            <Box
                              key={sIdx}
                              sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 0.5,
                                px: 1.5,
                                py: 0.75,
                                borderRadius: '8px',
                                bgcolor: currentTheme.paper,
                                color: currentTheme.text,
                                fontSize: '0.8125rem',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 500,
                                border: `1.5px solid ${currentTheme.border}`,
                              }}
                            >
                              {source.fallback_text || source.name}
                            </Box>
                          )
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>

                {idx < factCheck.verification_results.length - 1 && (
                  <Divider sx={{ mt: { xs: 4, sm: 6 }, borderColor: currentTheme.border }} />
                )}
              </Box>
            );
          })}
        </Box>
      ) : (
        <Box sx={{ height: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography sx={{ color: currentTheme.textSecondary }}>Loading verification data...</Typography>
        </Box>
      )}
    </Box>
  );

  // Mobile Bottom Sheet
  if (isMobile) {
    return (
      <MobileBottomSheet
        open={isOpen}
        onClose={onClose}
        title="Fact-Check"
        titleIcon={<AIIcon sx={{ fontSize: 20, color: currentTheme.accent }} />}
        fullHeight
        showCloseButton={false}
        showHeader={false}
        paperSx={{
          bgcolor: currentTheme.bg,
          transition: 'background-color 0.3s ease',
          '&::before': {
            background: `linear-gradient(90deg, ${currentTheme.accent}, ${currentTheme.accentSecondary}, ${currentTheme.accent}) !important`,
          },
        }}
        contentSx={{ p: 0, display: 'flex', flexDirection: 'column' }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2.5,
            py: 2,
            borderBottom: `1px solid ${currentTheme.border}`,
            bgcolor: currentTheme.bg,
            flexShrink: 0,
          }}
        >
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: '1.125rem',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: currentTheme.text,
              letterSpacing: '-0.02em',
            }}
          >
            <AIIcon sx={{ fontSize: 20, color: currentTheme.accent }} />
            Fact-Check Report
          </Typography>
          <ReaderControls />
        </Box>
        <Box
          sx={{
            flex: 1,
            overflow: 'auto',
            WebkitOverflowScrolling: 'touch',
            bgcolor: currentTheme.bg,
          }}
        >
          <FactCheckContent />
        </Box>
      </MobileBottomSheet>
    );
  }

  // Desktop Dialog
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        elevation: 0,
        sx: {
          bgcolor: currentTheme.bg,
          color: currentTheme.text,
          transition: 'background-color 0.3s ease, color 0.3s ease',
          backgroundImage: 'none',
          borderRadius: 3,
        },
      }}
      sx={{
        backdropFilter: 'blur(8px)',
        '& .MuiBackdrop-root': {
          bgcolor: 'rgba(0,0,0,0.7)',
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          py: 2,
          px: 4,
          borderBottom: `1px solid ${currentTheme.border}`,
          bgcolor: currentTheme.bg,
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              letterSpacing: '-0.02em',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <AIIcon sx={{ color: currentTheme.accent }} />
            Fact-Check Report
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ReaderControls />
          <Box sx={{ width: 1, height: 24, bgcolor: currentTheme.border, mx: 0.5 }} />
          <IconButton size="small" onClick={onClose} sx={{ color: currentTheme.text }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        <FactCheckContent />
      </DialogContent>
    </Dialog>
  );
};

FactCheckModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  factCheck: PropTypes.object,
  renderVerificationBadge: PropTypes.func.isRequired,
};

export default FactCheckModal;