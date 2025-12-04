/**
 * Navigation Controls Component
 * Navigation arrows for reel navigation (Desktop: side, Mobile: bottom center)
 */
import { Box, IconButton, Tooltip, alpha, useTheme, useMediaQuery } from '@mui/material';
import {
    KeyboardArrowUp as ArrowUpIcon,
    KeyboardArrowDown as ArrowDownIcon,
} from '@mui/icons-material';

const NavigationControls = ({
    onPrev,
    onNext,
    canGoPrev,
    canGoNext,
    visible = true,
    isMobile = false,
}) => {
    const theme = useTheme();
    const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));

    if (!visible) return null;

    const buttonStyles = {
        bgcolor: alpha(theme.palette.background.paper, 0.2),
        backdropFilter: 'blur(10px)',
        color: 'white',
        // Responsive sizes
        width: isSmallMobile ? 38 : isMobile ? 42 : 40,
        height: isSmallMobile ? 38 : isMobile ? 42 : 40,
        '&:hover': {
            bgcolor: alpha(theme.palette.background.paper, 0.3),
        },
        '&:disabled': {
            opacity: 0.3,
            color: 'white',
        },
    };

    // Mobile: Vertical buttons on right edge (positioned to not overlap with actions)
    if (isMobile) {
        return (
            <Box
                sx={{
                    position: 'absolute',
                    left: 'auto',
                    right: `calc(8px + env(safe-area-inset-right, 0px))`,
                    transform: 'none',
                    // Position in upper-middle area to not overlap with actions menu
                    top: '35%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.75,
                    zIndex: 5,
                }}
            >
                <IconButton
                    onClick={onPrev}
                    disabled={!canGoPrev}
                    sx={buttonStyles}
                >
                    <ArrowUpIcon sx={{ fontSize: isSmallMobile ? 20 : 24 }} />
                </IconButton>
                <IconButton
                    onClick={onNext}
                    disabled={!canGoNext}
                    sx={buttonStyles}
                >
                    <ArrowDownIcon sx={{ fontSize: isSmallMobile ? 20 : 24 }} />
                </IconButton>
            </Box>
        );
    }

    // Desktop/Tablet: Side navigation
    return (
        <Box
            sx={{
                position: 'absolute',
                right: { sm: 16, md: 20 },
                top: '50%',
                transform: 'translateY(-50%)',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
                zIndex: 20,
            }}
        >
            <Tooltip title="Previous (↑)" placement="left">
                <span>
                    <IconButton
                        onClick={onPrev}
                        disabled={!canGoPrev}
                        sx={buttonStyles}
                    >
                        <ArrowUpIcon />
                    </IconButton>
                </span>
            </Tooltip>
            <Tooltip title="Next (↓)" placement="left">
                <span>
                    <IconButton
                        onClick={onNext}
                        disabled={!canGoNext}
                        sx={buttonStyles}
                    >
                        <ArrowDownIcon />
                    </IconButton>
                </span>
            </Tooltip>
        </Box>
    );
};

export default NavigationControls;
