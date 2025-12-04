/**
 * Swipe Hint Component
 * Mobile-only hint showing swipe gesture
 */
import { motion } from 'framer-motion';
import { Box, Typography } from '@mui/material';
import { KeyboardArrowUp as ArrowUpIcon } from '@mui/icons-material';

const MotionBox = motion.create(Box);

const SwipeHint = ({ show }) => {
    if (!show) return null;

    return (
        <MotionBox
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ delay: 2.5, duration: 0.9 }}
            sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 20,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 0.75,
                pointerEvents: 'none',
            }}
        >
            <ArrowUpIcon
                sx={{
                    color: 'white',
                    fontSize: 20,
                    animation: 'bounce 1s infinite',
                    '@keyframes bounce': {
                        '0%, 100%': { transform: 'translateY(0)' },
                        '50%': { transform: 'translateY(-5px)' },
                    },
                }}
            />
            <Typography
                variant="caption"
                sx={{
                    color: 'white',
                    textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                    fontSize: { xs: '0.7rem', sm: '0.75rem' },
                }}
            >
                Swipe up for next
            </Typography>
        </MotionBox>
    );
};

export default SwipeHint;
