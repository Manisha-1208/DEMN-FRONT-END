/**
 * Loading Skeleton Component
 * Beautiful skeleton loading state for the platform stats page
 */

import { Box, Skeleton, Stack, Card } from '@mui/material';

const LoadingSkeleton = () => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: 'background.default',
                py: { xs: 6, md: 10 },
                px: { xs: 2, sm: 4 },
            }}
        >
            <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                {/* Hero Section Skeleton */}
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <Skeleton
                        variant="rounded"
                        width={180}
                        height={32}
                        sx={{ mx: 'auto', mb: 3, borderRadius: '16px' }}
                    />
                    <Skeleton
                        variant="rounded"
                        width="60%"
                        height={60}
                        sx={{ mx: 'auto', mb: 2, borderRadius: '8px' }}
                    />
                    <Skeleton
                        variant="rounded"
                        width="50%"
                        height={60}
                        sx={{ mx: 'auto', mb: 3, borderRadius: '8px' }}
                    />
                    <Skeleton
                        variant="rounded"
                        width="40%"
                        height={24}
                        sx={{ mx: 'auto', mb: 4, borderRadius: '8px' }}
                    />

                    {/* CTA Buttons */}
                    <Stack
                        direction="row"
                        spacing={2}
                        justifyContent="center"
                        sx={{ mb: 6 }}
                    >
                        <Skeleton
                            variant="rounded"
                            width={180}
                            height={52}
                            sx={{ borderRadius: '12px' }}
                        />
                        <Skeleton
                            variant="rounded"
                            width={120}
                            height={52}
                            sx={{ borderRadius: '12px' }}
                        />
                    </Stack>

                    {/* Stats Counter Skeleton */}
                    <Card
                        sx={{
                            maxWidth: 900,
                            mx: 'auto',
                            p: { xs: 3, md: 4 },
                            borderRadius: '24px',
                            background: (theme) =>
                                theme.palette.mode === 'dark'
                                    ? 'rgba(30, 30, 30, 0.6)'
                                    : 'rgba(255, 255, 255, 0.6)',
                            backdropFilter: 'blur(20px)',
                        }}
                    >
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                                gap: 3,
                            }}
                        >
                            {[...Array(4)].map((_, i) => (
                                <Box key={i} sx={{ textAlign: 'center' }}>
                                    <Skeleton
                                        variant="rounded"
                                        width={80}
                                        height={40}
                                        sx={{ mx: 'auto', mb: 1, borderRadius: '8px' }}
                                    />
                                    <Skeleton
                                        variant="rounded"
                                        width={100}
                                        height={16}
                                        sx={{ mx: 'auto', borderRadius: '8px' }}
                                    />
                                </Box>
                            ))}
                        </Box>
                    </Card>
                </Box>

                {/* Activity Section Skeleton */}
                <Box sx={{ mb: 8 }}>
                    <Skeleton
                        variant="rounded"
                        width={200}
                        height={32}
                        sx={{ mx: 'auto', mb: 4, borderRadius: '8px' }}
                    />
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                            gap: 3,
                        }}
                    >
                        {[...Array(4)].map((_, i) => (
                            <Card
                                key={i}
                                sx={{
                                    p: 3,
                                    borderRadius: '20px',
                                    background: (theme) =>
                                        theme.palette.mode === 'dark'
                                            ? 'rgba(30, 30, 30, 0.6)'
                                            : 'rgba(255, 255, 255, 0.8)',
                                    backdropFilter: 'blur(20px)',
                                }}
                            >
                                <Skeleton
                                    variant="rounded"
                                    width={56}
                                    height={56}
                                    sx={{ mb: 2, borderRadius: '16px' }}
                                />
                                <Skeleton
                                    variant="rounded"
                                    width={80}
                                    height={14}
                                    sx={{ mb: 1, borderRadius: '8px' }}
                                />
                                <Skeleton
                                    variant="rounded"
                                    width={60}
                                    height={32}
                                    sx={{ mb: 0.5, borderRadius: '8px' }}
                                />
                                <Skeleton
                                    variant="rounded"
                                    width={100}
                                    height={12}
                                    sx={{ borderRadius: '8px' }}
                                />
                            </Card>
                        ))}
                    </Box>
                </Box>

                {/* Features Section Skeleton */}
                <Box sx={{ mb: 8 }}>
                    <Skeleton
                        variant="rounded"
                        width={250}
                        height={32}
                        sx={{ mx: 'auto', mb: 4, borderRadius: '8px' }}
                    />
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
                            gap: 3,
                        }}
                    >
                        {[...Array(6)].map((_, i) => (
                            <Card
                                key={i}
                                sx={{
                                    p: 4,
                                    borderRadius: '24px',
                                    background: (theme) =>
                                        theme.palette.mode === 'dark'
                                            ? 'rgba(30, 30, 30, 0.6)'
                                            : 'rgba(255, 255, 255, 0.8)',
                                    backdropFilter: 'blur(20px)',
                                }}
                            >
                                <Skeleton
                                    variant="rounded"
                                    width={64}
                                    height={64}
                                    sx={{ mb: 2.5, borderRadius: '18px' }}
                                />
                                <Skeleton
                                    variant="rounded"
                                    width="60%"
                                    height={24}
                                    sx={{ mb: 1.5, borderRadius: '8px' }}
                                />
                                <Skeleton
                                    variant="rounded"
                                    width="100%"
                                    height={16}
                                    sx={{ mb: 1, borderRadius: '8px' }}
                                />
                                <Skeleton
                                    variant="rounded"
                                    width="80%"
                                    height={16}
                                    sx={{ borderRadius: '8px' }}
                                />
                            </Card>
                        ))}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default LoadingSkeleton;
