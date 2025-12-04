/**
 * Reel Counter Component
 * Displays current position in reel feed
 */
import { Box, Typography, alpha, useTheme } from '@mui/material';

const ReelCounter = ({ current, total, hasMore }) => {
    const theme = useTheme();

    return (
        <Box
            sx={{
                position: 'absolute',
                // Bottom positioning: content area now excludes mobile nav
                bottom: { xs: 12, sm: 16, md: 20 },
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 20,
                px: 1.5,
                py: 0.5,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.background.paper, 0.2),
                backdropFilter: 'blur(10px)',
            }}
        >
            <Typography
                variant="caption"
                sx={{
                    color: 'white',
                    fontWeight: 600,
                    fontSize: { xs: '0.65rem', sm: '0.75rem' },
                }}
            >
                {current} / {total}
                {hasMore && '+'}
            </Typography>
        </Box>
    );
};

export default ReelCounter;
