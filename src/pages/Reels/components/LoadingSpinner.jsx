/**
 * Loading Spinner Component
 * Displays loading indicator when fetching more reels
 */
import { Box, CircularProgress } from '@mui/material';

const LoadingSpinner = ({ show }) => {
    if (!show) return null;

    return (
        <Box
            sx={{
                position: 'absolute',
                // Positioned in lower third of content area
                bottom: { xs: 40, sm: 50, md: 60 },
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 20,
            }}
        >
            <CircularProgress size={20} sx={{ color: 'white' }} />
        </Box>
    );
};

export default LoadingSpinner;
