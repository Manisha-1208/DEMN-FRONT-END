/**
 * Progress Indicator Component
 * Visual indicator showing position in reels list
 */
import { Box, alpha, useTheme, useMediaQuery } from '@mui/material';
import { getVisibleProgressIndices } from '../utils/helpers';

const ProgressIndicator = ({
    totalItems,
    currentIndex,
    onSelect,
    visibleCount = 5
}) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    // Get indices to display (centered around current)
    const visibleIndices = getVisibleProgressIndices(
        Array(totalItems).fill(null),
        currentIndex,
        isMobile ? 4 : visibleCount // Show fewer on mobile
    );

    return (
        <Box
            sx={{
                position: 'absolute',
                left: { xs: 6, sm: 12, md: 16 },
                top: '50%',
                transform: 'translateY(-50%)',
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 0.4, sm: 0.5 },
                zIndex: 20,
            }}
        >
            {visibleIndices.map((index) => {
                const isActive = index === currentIndex;
                return (
                    <Box
                        key={index}
                        onClick={() => onSelect(index)}
                        sx={{
                            width: { xs: 3, sm: 4 },
                            height: isActive
                                ? { xs: 18, sm: 24 }
                                : { xs: 8, sm: 12 },
                            borderRadius: 2,
                            bgcolor: isActive
                                ? theme.palette.primary.main
                                : alpha(theme.palette.common.white, 0.3),
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                bgcolor: isActive
                                    ? theme.palette.primary.main
                                    : alpha(theme.palette.common.white, 0.5),
                            },
                        }}
                    />
                );
            })}
        </Box>
    );
};

export default ProgressIndicator;
