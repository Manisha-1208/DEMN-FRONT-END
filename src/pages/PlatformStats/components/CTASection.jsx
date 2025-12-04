/**
 * Call To Action Section Component
 * Final persuasive section to drive sign-ups
 */

import { Link } from 'react-router-dom';
import { Box, Typography, Button, Stack, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import {
    RocketLaunch as RocketIcon,
    ArrowForward as ArrowIcon,
    CheckCircle as CheckIcon,
} from '@mui/icons-material';
import { gradientShift, pulseGlow, float } from '../styles/animations';

const benefits = [
    'Free to join',
    'No ads, ever',
    'AI-powered verification',
    'Full privacy control',
];

const CTASection = () => {
    return (
        <Box
            component="section"
            sx={{
                py: { xs: 8, sm: 10, md: 14 },
                px: { xs: 2, sm: 4 },
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background gradient */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    background: (theme) =>
                        `linear-gradient(135deg, ${theme.palette.primary.main}08 0%, ${theme.palette.secondary.main}08 100%)`,
                    zIndex: 0,
                }}
            />

            {/* Decorative elements */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '20%',
                    left: '10%',
                    width: 300,
                    height: 300,
                    borderRadius: '50%',
                    background: (theme) =>
                        `radial-gradient(circle, ${theme.palette.primary.main}15 0%, transparent 70%)`,
                    filter: 'blur(60px)',
                    animation: `${float} 8s ease-in-out infinite`,
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    bottom: '20%',
                    right: '10%',
                    width: 250,
                    height: 250,
                    borderRadius: '50%',
                    background: (theme) =>
                        `radial-gradient(circle, ${theme.palette.secondary.main}15 0%, transparent 70%)`,
                    filter: 'blur(60px)',
                    animation: `${float} 10s ease-in-out infinite reverse`,
                }}
            />

            <Box
                sx={{
                    maxWidth: 800,
                    mx: 'auto',
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1,
                }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Badge */}
                    <Chip
                        icon={<RocketIcon sx={{ fontSize: 18 }} />}
                        label="Join the Revolution"
                        sx={{
                            mb: 3,
                            py: 2.5,
                            px: 1,
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            background: (theme) =>
                                `linear-gradient(135deg, ${theme.palette.primary.main}20 0%, ${theme.palette.secondary.main}20 100%)`,
                            border: (theme) => `1px solid ${theme.palette.primary.main}40`,
                            color: 'primary.main',
                            '& .MuiChip-icon': {
                                color: 'primary.main',
                            },
                        }}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3.25rem' },
                            fontWeight: 900,
                            lineHeight: 1.1,
                            letterSpacing: '-0.02em',
                            mb: 3,
                        }}
                    >
                        Ready to Share{' '}
                        <Box
                            component="span"
                            sx={{
                                background: (theme) =>
                                    `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                backgroundSize: '200% 200%',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                animation: `${gradientShift} 4s ease-in-out infinite`,
                            }}
                        >
                            Your Truth?
                        </Box>
                    </Typography>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Typography
                        sx={{
                            fontSize: { xs: '1rem', sm: '1.125rem' },
                            color: 'text.secondary',
                            lineHeight: 1.6,
                            mb: 4,
                            maxWidth: 600,
                            mx: 'auto',
                        }}
                    >
                        Join thousands of truth-seekers who believe in a social network built on verified facts.
                        Start your journey today.
                    </Typography>
                </motion.div>

                {/* Benefits */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <Stack
                        direction="row"
                        spacing={2}
                        justifyContent="center"
                        flexWrap="wrap"
                        sx={{ mb: 5, gap: 1.5 }}
                    >
                        {benefits.map((benefit, index) => (
                            <Chip
                                key={index}
                                icon={<CheckIcon sx={{ fontSize: 16, color: 'success.main !important' }} />}
                                label={benefit}
                                variant="outlined"
                                sx={{
                                    py: 2,
                                    fontSize: '0.8125rem',
                                    fontWeight: 500,
                                    borderColor: 'success.main',
                                    color: 'text.primary',
                                    bgcolor: (theme) =>
                                        theme.palette.mode === 'dark'
                                            ? 'rgba(16, 185, 129, 0.1)'
                                            : 'rgba(16, 185, 129, 0.05)',
                                }}
                            />
                        ))}
                    </Stack>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={2}
                        justifyContent="center"
                    >
                        <Button
                            component={Link}
                            to="/register"
                            variant="contained"
                            size="large"
                            endIcon={<ArrowIcon />}
                            sx={{
                                py: 2,
                                px: 5,
                                fontSize: '1.0625rem',
                                fontWeight: 700,
                                borderRadius: '14px',
                                background: (theme) =>
                                    `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                boxShadow: (theme) => `0 8px 32px ${theme.palette.primary.main}40`,
                                animation: `${pulseGlow} 3s ease-in-out infinite`,
                                '&:hover': {
                                    transform: 'translateY(-3px) scale(1.02)',
                                    boxShadow: (theme) => `0 12px 40px ${theme.palette.primary.main}50`,
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Create Free Account
                        </Button>
                        <Button
                            component={Link}
                            to="/"
                            variant="outlined"
                            size="large"
                            sx={{
                                py: 2,
                                px: 5,
                                fontSize: '1.0625rem',
                                fontWeight: 600,
                                borderRadius: '14px',
                                borderWidth: '2px',
                                '&:hover': {
                                    borderWidth: '2px',
                                    transform: 'translateY(-3px)',
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Learn More
                        </Button>
                    </Stack>
                </motion.div>

                {/* Trust indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <Typography
                        sx={{
                            mt: 5,
                            fontSize: '0.8125rem',
                            color: 'text.secondary',
                        }}
                    >
                        🔒 Your data is encrypted and never sold. {' '}
                        <Box
                            component={Link}
                            to="/privacy"
                            sx={{
                                color: 'primary.main',
                                textDecoration: 'none',
                                '&:hover': {
                                    textDecoration: 'underline',
                                },
                            }}
                        >
                            Read our Privacy Policy
                        </Box>
                    </Typography>
                </motion.div>
            </Box>
        </Box>
    );
};

export default CTASection;
