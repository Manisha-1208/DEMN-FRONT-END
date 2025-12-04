/**
 * Animated Background Component
 * Creates an immersive, dynamic background with particles and gradients
 */

import { Box } from '@mui/material';
import {
    particleFloat,
    networkPulse,
    scanLine,
    rotate
} from '../styles/animations';

const AnimatedBackground = () => {
    // Generate random positions for particles
    const particles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 6 + 4,
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 15,
    }));

    return (
        <Box
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                overflow: 'hidden',
                zIndex: -1,
                pointerEvents: 'none',
            }}
        >
            {/* Base gradient layer */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    background: (theme) =>
                        theme.palette.mode === 'dark'
                            ? `
                radial-gradient(ellipse at 20% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 0%, rgba(236, 72, 153, 0.1) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 100%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
              `
                            : `
                radial-gradient(ellipse at 20% 0%, rgba(139, 92, 246, 0.08) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 0%, rgba(236, 72, 153, 0.06) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 100%, rgba(59, 130, 246, 0.06) 0%, transparent 50%)
              `,
                }}
            />

            {/* Animated mesh gradient */}
            <Box
                sx={{
                    position: 'absolute',
                    width: '150%',
                    height: '150%',
                    top: '-25%',
                    left: '-25%',
                    background: (theme) =>
                        theme.palette.mode === 'dark'
                            ? `
                radial-gradient(circle at 30% 20%, rgba(139, 92, 246, 0.2) 0%, transparent 40%),
                radial-gradient(circle at 70% 80%, rgba(236, 72, 153, 0.15) 0%, transparent 40%)
              `
                            : `
                radial-gradient(circle at 30% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 40%),
                radial-gradient(circle at 70% 80%, rgba(236, 72, 153, 0.08) 0%, transparent 40%)
              `,
                    animation: `${rotate} 60s linear infinite`,
                    filter: 'blur(60px)',
                }}
            />

            {/* Network grid overlay */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.15,
                    backgroundImage: (theme) => `
            linear-gradient(${theme.palette.primary.main}15 1px, transparent 1px),
            linear-gradient(90deg, ${theme.palette.primary.main}15 1px, transparent 1px)
          `,
                    backgroundSize: '80px 80px',
                    animation: `${networkPulse} 4s ease-in-out infinite`,
                }}
            />

            {/* Floating particles */}
            {particles.map((particle) => (
                <Box
                    key={particle.id}
                    sx={{
                        position: 'absolute',
                        left: particle.left,
                        top: particle.top,
                        width: particle.size,
                        height: particle.size,
                        borderRadius: '50%',
                        background: (theme) =>
                            theme.palette.mode === 'dark'
                                ? `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`
                                : `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.secondary.light} 100%)`,
                        opacity: 0.4,
                        animation: `${particleFloat} ${particle.duration}s ease-in-out infinite`,
                        animationDelay: `${particle.delay}s`,
                        filter: 'blur(1px)',
                    }}
                />
            ))}

            {/* Scan lines */}
            {[0, 1, 2].map((i) => (
                <Box
                    key={`scan-${i}`}
                    sx={{
                        position: 'absolute',
                        width: '100%',
                        height: '2px',
                        top: `${25 + i * 25}%`,
                        left: '-100%',
                        background: (theme) =>
                            `linear-gradient(90deg, transparent, ${theme.palette.primary.main}40, transparent)`,
                        animation: `${scanLine} ${15 + i * 5}s linear infinite`,
                        animationDelay: `${i * 3}s`,
                    }}
                />
            ))}

            {/* Large decorative orbs */}
            <Box
                sx={{
                    position: 'absolute',
                    width: { xs: '300px', md: '500px' },
                    height: { xs: '300px', md: '500px' },
                    borderRadius: '50%',
                    top: '-10%',
                    right: '-10%',
                    background: (theme) =>
                        `radial-gradient(circle, ${theme.palette.primary.main}20 0%, transparent 70%)`,
                    filter: 'blur(80px)',
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    width: { xs: '250px', md: '400px' },
                    height: { xs: '250px', md: '400px' },
                    borderRadius: '50%',
                    bottom: '-10%',
                    left: '-10%',
                    background: (theme) =>
                        `radial-gradient(circle, ${theme.palette.secondary.main}20 0%, transparent 70%)`,
                    filter: 'blur(80px)',
                }}
            />

            {/* Subtle noise overlay */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.03,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />
        </Box>
    );
};

export default AnimatedBackground;
