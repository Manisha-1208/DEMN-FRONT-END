import { memo } from 'react';
import { Box, Typography, Card, Grid, Button, Stack, useTheme, alpha, Tooltip } from '@mui/material';
import {
    CheckCircle as CheckIcon,
    Delete as DeleteIcon,
    AutoAwesome as AIIcon,
    Warning as WarningIcon,
    Rocket as PublishIcon,
    Info as InfoIcon,
} from '@mui/icons-material';
import { Spinner } from '../../../components/feedback';

const ActionSelector = ({
    selectedAction,
    setSelectedAction,
    hasEditSuggestions,
    onApprove,
    isSubmitting,
}) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    const actionCards = [
        {
            id: 'publish_as_is',
            icon: PublishIcon,
            title: 'Publish As Is',
            description: 'Post your content with the current verification status visible to all users',
            color: 'primary',
            gradientFrom: theme.palette.primary.main,
            gradientTo: theme.palette.secondary.main,
            available: true,
        },
        {
            id: 'apply_ai_fix',
            icon: AIIcon,
            title: 'Apply AI Fix',
            description: 'Auto-apply suggested corrections and publish as fully verified content',
            color: 'success',
            gradientFrom: theme.palette.success.main,
            gradientTo: theme.palette.info.main,
            available: false,
            comingSoon: true,
        },
        {
            id: 'cancel',
            icon: DeleteIcon,
            title: 'Delete Content',
            description: 'Permanently remove this content and all associated data',
            color: 'error',
            gradientFrom: theme.palette.error.main,
            gradientTo: theme.palette.warning.main,
            available: true,
        },
    ];

    return (
        <Card
            sx={{
                background: isDark
                    ? `linear-gradient(145deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.default, 0.95)} 100%)`
                    : `linear-gradient(145deg, #fff 0%, ${alpha(theme.palette.grey[50], 0.9)} 100%)`,
                padding: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: { xs: 3, md: 4 },
                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                boxShadow: isDark
                    ? `0 8px 32px ${alpha('#000', 0.3)}`
                    : `0 8px 32px ${alpha(theme.palette.primary.main, 0.08)}`,
                // Reduced backdrop filter for better performance
                backdropFilter: 'blur(8px)',
            }}
        >
            {/* Header */}
            <Stack direction="row" alignItems="center" spacing={2} sx={{ marginBottom: 3 }}>
                <Box
                    sx={{
                        background: `linear-gradient(135deg, ${alpha(theme.palette.warning.main, 0.15)} 0%, ${alpha(theme.palette.primary.main, 0.1)} 100%)`,
                        borderRadius: 3,
                        padding: 1.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                    }}
                >
                    <WarningIcon sx={{ fontSize: 28, color: 'warning.main' }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Typography
                        variant="h6"
                        sx={{
                            fontSize: { xs: '1.125rem', md: '1.25rem' },
                            fontWeight: 800,
                            marginBottom: 0.5,
                        }}
                    >
                        Choose Your Action
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Review the findings and decide how to proceed
                    </Typography>
                </Box>
            </Stack>

            {/* Action Cards Grid */}
            <Grid container spacing={2} sx={{ marginBottom: 3 }}>
                {actionCards.map((action) => {
                    const IconComponent = action.icon;
                    const isSelected = selectedAction === action.id;
                    const isDisabled = !action.available;

                    return (
                        <Grid
                            item
                            xs={12}
                            sm={hasEditSuggestions ? 6 : 12}
                            md={hasEditSuggestions ? 4 : 6}
                            key={action.id}
                        >
                            <Tooltip
                                title={action.comingSoon ? 'This feature is coming soon!' : ''}
                                arrow
                                placement="top"
                            >
                                <Card
                                    onClick={() => action.available && setSelectedAction(action.id)}
                                    sx={{
                                        padding: { xs: 2, md: 2.5 },
                                        borderRadius: 3,
                                        border: isSelected
                                            ? `2px solid ${theme.palette[action.color].main}`
                                            : `2px solid ${alpha(theme.palette.divider, 0.15)}`,
                                        cursor: action.available ? 'pointer' : 'not-allowed',
                                        opacity: isDisabled ? 0.6 : 1,
                                        background: isSelected
                                            ? `linear-gradient(145deg, ${alpha(action.gradientFrom, isDark ? 0.15 : 0.08)} 0%, ${alpha(action.gradientTo, isDark ? 0.1 : 0.04)} 100%)`
                                            : isDark
                                                ? alpha(theme.palette.background.paper, 0.6)
                                                : '#fff',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        // Optimized transitions for better performance
                                        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                                        willChange: 'transform',
                                        transform: isSelected ? 'translateY(-4px) scale(1.02)' : 'none',
                                        boxShadow: isSelected
                                            ? `0 12px 28px ${alpha(action.gradientFrom, 0.25)}`
                                            : `0 2px 8px ${alpha('#000', isDark ? 0.2 : 0.06)}`,
                                        '&:hover': action.available && !isSelected && {
                                            borderColor: alpha(theme.palette[action.color].main, 0.5),
                                            transform: 'translateY(-2px)',
                                            boxShadow: `0 8px 20px ${alpha(action.gradientFrom, 0.15)}`,
                                        },
                                    }}
                                >
                                    {/* Selected checkmark */}
                                    {isSelected && (
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                top: 12,
                                                right: 12,
                                                width: 28,
                                                height: 28,
                                                borderRadius: '50%',
                                                bgcolor: `${action.color}.main`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                boxShadow: `0 4px 12px ${alpha(action.gradientFrom, 0.4)}`,
                                            }}
                                        >
                                            <CheckIcon sx={{ fontSize: 18, color: 'white' }} />
                                        </Box>
                                    )}

                                    {/* Coming Soon Badge */}
                                    {action.comingSoon && (
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                top: 12,
                                                right: 12,
                                                padding: '4px 10px',
                                                borderRadius: 2,
                                                bgcolor: 'success.main',
                                                color: 'white',
                                                fontSize: '0.625rem',
                                                fontWeight: 700,
                                                letterSpacing: '0.5px',
                                                textTransform: 'uppercase',
                                                boxShadow: `0 2px 8px ${alpha(theme.palette.success.main, 0.4)}`,
                                            }}
                                        >
                                            Coming Soon
                                        </Box>
                                    )}

                                    {/* Icon and Title */}
                                    <Stack direction="row" alignItems="center" spacing={1.5} sx={{ marginBottom: 1.5 }}>
                                        <Box
                                            sx={{
                                                background: isSelected
                                                    ? `linear-gradient(135deg, ${action.gradientFrom} 0%, ${action.gradientTo} 100%)`
                                                    : `linear-gradient(135deg, ${alpha(action.gradientFrom, 0.15)} 0%, ${alpha(action.gradientTo, 0.1)} 100%)`,
                                                color: isSelected ? 'white' : `${action.color}.main`,
                                                borderRadius: 2.5,
                                                padding: 1.25,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                border: isSelected ? 'none' : `1px solid ${alpha(action.gradientFrom, 0.2)}`,
                                                transition: 'all 0.3s ease',
                                            }}
                                        >
                                            <IconComponent sx={{ fontSize: 24 }} />
                                        </Box>
                                        <Typography
                                            variant="subtitle1"
                                            sx={{
                                                fontWeight: 700,
                                                fontSize: '1rem',
                                                color: isSelected ? `${action.color}.main` : 'text.primary',
                                            }}
                                        >
                                            {action.title}
                                        </Typography>
                                    </Stack>

                                    {/* Description */}
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontSize: '0.8125rem',
                                            color: 'text.secondary',
                                            lineHeight: 1.6,
                                            paddingRight: action.comingSoon || isSelected ? 3 : 0,
                                        }}
                                    >
                                        {action.description}
                                    </Typography>
                                </Card>
                            </Tooltip>
                        </Grid>
                    );
                })}
            </Grid>

            {/* Submit Button */}
            <Button
                onClick={onApprove}
                variant="contained"
                size="large"
                fullWidth
                disabled={!selectedAction || isSubmitting}
                startIcon={
                    isSubmitting ? (
                        <Spinner size="sm" color="white" />
                    ) : selectedAction === 'cancel' ? (
                        <DeleteIcon />
                    ) : (
                        <PublishIcon />
                    )
                }
                sx={{
                    padding: '14px 28px',
                    fontSize: '1rem',
                    fontWeight: 700,
                    textTransform: 'none',
                    borderRadius: 3,
                    background: selectedAction === 'cancel'
                        ? `linear-gradient(135deg, ${theme.palette.error.main} 0%, ${theme.palette.error.dark} 100%)`
                        : `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    boxShadow: `0 8px 24px ${alpha(
                        selectedAction === 'cancel' ? theme.palette.error.main : theme.palette.primary.main,
                        0.35
                    )}`,
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: `0 12px 32px ${alpha(
                            selectedAction === 'cancel' ? theme.palette.error.main : theme.palette.primary.main,
                            0.45
                        )}`,
                    },
                    '&:active': {
                        transform: 'translateY(0)',
                    },
                    '&:disabled': {
                        background: isDark
                            ? alpha(theme.palette.grey[700], 0.5)
                            : alpha(theme.palette.grey[400], 0.5),
                        boxShadow: 'none',
                    },
                }}
            >
                {isSubmitting
                    ? 'Processing...'
                    : selectedAction === 'cancel'
                        ? 'Confirm Delete'
                        : 'Confirm & Publish'}
            </Button>

            {/* Warning if no selection */}
            {!selectedAction && (
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 1,
                        marginTop: 2,
                        padding: 1.5,
                        bgcolor: alpha(theme.palette.warning.main, 0.08),
                        borderRadius: 2,
                        border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                    }}
                >
                    <InfoIcon sx={{ fontSize: 18, color: 'warning.main' }} />
                    <Typography
                        variant="body2"
                        sx={{
                            fontWeight: 600,
                            color: 'warning.main',
                        }}
                    >
                        Please select an action above to continue
                    </Typography>
                </Box>
            )}
        </Card>
    );
};

export default memo(ActionSelector);