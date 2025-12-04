/**
 * Footer Section Component
 * Minimal footer with links and branding
 */

import { Link } from 'react-router-dom';
import { Box, Typography, Stack } from '@mui/material';
import { gradientShift } from '../styles/animations';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const links = [
        { label: 'Home', path: '/' },
        { label: 'Privacy Policy', path: '/privacy' },
        { label: 'Login', path: '/login' },
        { label: 'Register', path: '/register' },
    ];

    return (
        <Box
            component="footer"
            sx={{
                py: { xs: 4, md: 6 },
                px: { xs: 2, sm: 4 },
                borderTop: (theme) =>
                    `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
            }}
        >
            <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                <Stack
                    direction={{ xs: 'column', md: 'row' }}
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={3}
                >
                    {/* Logo & Tagline */}
                    <Stack alignItems={{ xs: 'center', md: 'flex-start' }} spacing={1}>
                        <Typography
                            sx={{
                                fontSize: '1.5rem',
                                fontWeight: 800,
                                background: (theme) =>
                                    `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                backgroundSize: '200% 200%',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                animation: `${gradientShift} 4s ease-in-out infinite`,
                            }}
                        >
                            D.E.M.N
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '0.8125rem',
                                color: 'text.secondary',
                            }}
                        >
                            Share Your Truth, Verified Facts
                        </Typography>
                    </Stack>

                    {/* Links */}
                    <Stack
                        direction="row"
                        spacing={{ xs: 2, sm: 3 }}
                        flexWrap="wrap"
                        justifyContent="center"
                    >
                        {links.map((link) => (
                            <Box
                                key={link.label}
                                component={Link}
                                to={link.path}
                                sx={{
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    color: 'text.secondary',
                                    textDecoration: 'none',
                                    transition: 'color 0.2s ease',
                                    '&:hover': {
                                        color: 'primary.main',
                                    },
                                }}
                            >
                                {link.label}
                            </Box>
                        ))}
                    </Stack>

                    {/* Copyright */}
                    <Typography
                        sx={{
                            fontSize: '0.75rem',
                            color: 'text.secondary',
                        }}
                    >
                        © {currentYear} D.E.M.N. All rights reserved.
                    </Typography>
                </Stack>
            </Box>
        </Box>
    );
};

export default Footer;
