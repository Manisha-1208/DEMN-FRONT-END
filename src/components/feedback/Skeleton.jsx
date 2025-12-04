import { Skeleton as MuiSkeleton, Box, Stack } from '@mui/material';

/**
 * PIXEL-PERFECT SKELETON COMPONENTS
 * These match the exact layouts of each page to eliminate Cumulative Layout Shift (CLS)
 */

// ============================================================================
// ANALYTICS DASHBOARD - Matches Analytics/index.jsx exactly
// ============================================================================
export const SkeletonAnalyticsDashboard = () => {
    return (
        <Box sx={{ width: '100%' }}>
            {/* Header Card - AnalyticsHeader component */}
            <Box
                sx={{
                    p: { xs: 2.5, sm: 3, md: 4 },
                    borderRadius: { xs: 3, md: 4 },
                    bgcolor: 'background.paper',
                    mb: { xs: 2, sm: 3 },
                    border: 1,
                    borderColor: 'divider',
                }}
            >
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }} justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="center">
                        <MuiSkeleton variant="rounded" width={56} height={56} sx={{ borderRadius: 3 }} />
                        <Box>
                            <MuiSkeleton variant="text" width={180} height={32} />
                            <MuiSkeleton variant="text" width={140} height={20} />
                        </Box>
                    </Stack>
                    <MuiSkeleton variant="rounded" width={120} height={36} sx={{ borderRadius: 2 }} />
                </Stack>
            </Box>

            {/* Time Range Selector - TimeRangeSelector component */}
            <Box
                sx={{
                    display: 'flex',
                    gap: 1,
                    mb: { xs: 2, sm: 3 },
                    flexWrap: 'wrap',
                }}
            >
                {[1, 2, 3, 4].map((i) => (
                    <MuiSkeleton
                        key={i}
                        variant="rounded"
                        width={{ xs: 70, sm: 90 }}
                        height={40}
                        sx={{ borderRadius: 2 }}
                    />
                ))}
            </Box>

            {/* Overview Cards - 6 cards matching OverviewCards grid */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(6, 1fr)' },
                    gap: { xs: 1.5, sm: 2, md: 2.5 },
                    mb: 4,
                }}
            >
                {Array.from({ length: 6 }).map((_, i) => (
                    <Box
                        key={i}
                        sx={{
                            p: { xs: 2, md: 2.5 },
                            borderRadius: 4,
                            bgcolor: 'background.paper',
                            border: 1,
                            borderColor: 'divider',
                            textAlign: 'center',
                        }}
                    >
                        <MuiSkeleton variant="rounded" width={44} height={44} sx={{ mx: 'auto', mb: 1.5, borderRadius: 3 }} />
                        <MuiSkeleton variant="text" width="60%" height={32} sx={{ mx: 'auto' }} />
                        <MuiSkeleton variant="text" width="80%" height={16} sx={{ mx: 'auto' }} />
                    </Box>
                ))}
            </Box>

            {/* Charts Row - EngagementChart (1.2fr) + VerificationPieChart (1fr) */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: '1.2fr 1fr' },
                    gap: { xs: 2, sm: 3 },
                    mt: { xs: 2, sm: 3 },
                    mb: { xs: 2, sm: 3 },
                }}
            >
                {/* EngagementChart skeleton */}
                <Box
                    sx={{
                        p: { xs: 2, sm: 3 },
                        borderRadius: { xs: 3, md: 4 },
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                        minHeight: { xs: 400, md: 450 },
                    }}
                >
                    <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                        <MuiSkeleton variant="rounded" width={48} height={48} sx={{ borderRadius: 3 }} />
                        <Box flex={1}>
                            <MuiSkeleton variant="text" width="50%" height={28} />
                            <MuiSkeleton variant="text" width="35%" height={18} />
                        </Box>
                    </Stack>
                    <MuiSkeleton variant="rounded" width="100%" height={300} sx={{ borderRadius: 2 }} />
                </Box>

                {/* VerificationPieChart skeleton */}
                <Box
                    sx={{
                        p: { xs: 2, sm: 3 },
                        borderRadius: { xs: 3, md: 4 },
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                        minHeight: { xs: 400, md: 450 },
                    }}
                >
                    <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                        <MuiSkeleton variant="rounded" width={48} height={48} sx={{ borderRadius: 3 }} />
                        <Box flex={1}>
                            <MuiSkeleton variant="text" width="60%" height={28} />
                            <MuiSkeleton variant="text" width="40%" height={18} />
                        </Box>
                    </Stack>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                        <MuiSkeleton variant="circular" width={200} height={200} />
                    </Box>
                    <Stack spacing={1}>
                        {[1, 2, 3, 4].map((i) => (
                            <Stack key={i} direction="row" spacing={1} alignItems="center">
                                <MuiSkeleton variant="circular" width={12} height={12} />
                                <MuiSkeleton variant="text" width="30%" height={18} />
                                <Box flex={1} />
                                <MuiSkeleton variant="text" width={40} height={18} />
                            </Stack>
                        ))}
                    </Stack>
                </Box>
            </Box>

            {/* Reports and Top Content Row - 1fr 1fr */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
                    gap: { xs: 2, sm: 3 },
                    mb: { xs: 2, sm: 3 },
                }}
            >
                {/* ReportsList skeleton */}
                <Box
                    sx={{
                        p: { xs: 2, sm: 3 },
                        borderRadius: { xs: 3, md: 4 },
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                    }}
                >
                    <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                        <MuiSkeleton variant="rounded" width={48} height={48} sx={{ borderRadius: 3 }} />
                        <Box flex={1}>
                            <MuiSkeleton variant="text" width="50%" height={28} />
                            <MuiSkeleton variant="text" width="30%" height={18} />
                        </Box>
                    </Stack>
                    <Stack spacing={1.5}>
                        {[1, 2, 3, 4].map((i) => (
                            <Box
                                key={i}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2,
                                    p: 2,
                                    borderRadius: 2,
                                    border: 1,
                                    borderColor: 'divider',
                                }}
                            >
                                <MuiSkeleton variant="circular" width={44} height={44} />
                                <Box flex={1}>
                                    <MuiSkeleton variant="text" width="25%" height={16} />
                                    <MuiSkeleton variant="text" width="70%" height={18} />
                                </Box>
                                <MuiSkeleton variant="rounded" width={80} height={24} sx={{ borderRadius: 99 }} />
                            </Box>
                        ))}
                    </Stack>
                </Box>

                {/* TopContent skeleton */}
                <Box
                    sx={{
                        p: { xs: 2, sm: 3 },
                        borderRadius: { xs: 3, md: 4 },
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                    }}
                >
                    <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                        <MuiSkeleton variant="rounded" width={48} height={48} sx={{ borderRadius: 3 }} />
                        <Box flex={1}>
                            <MuiSkeleton variant="text" width="50%" height={28} />
                            <MuiSkeleton variant="text" width="30%" height={18} />
                        </Box>
                    </Stack>
                    <Stack spacing={1.5}>
                        {[1, 2, 3].map((i) => (
                            <Box
                                key={i}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2,
                                    p: 2,
                                    borderRadius: 2,
                                    border: 1,
                                    borderColor: 'divider',
                                }}
                            >
                                <MuiSkeleton variant="rounded" width={64} height={64} sx={{ borderRadius: 2 }} />
                                <Box flex={1}>
                                    <MuiSkeleton variant="text" width="60%" height={18} />
                                    <Stack direction="row" spacing={2} mt={0.5}>
                                        <MuiSkeleton variant="text" width={50} height={16} />
                                        <MuiSkeleton variant="text" width={50} height={16} />
                                    </Stack>
                                </Box>
                                <MuiSkeleton variant="rounded" width={36} height={36} sx={{ borderRadius: 2 }} />
                            </Box>
                        ))}
                    </Stack>
                </Box>
            </Box>

            {/* Platform Stats Card */}
            <Box
                sx={{
                    p: { xs: 2, sm: 3 },
                    borderRadius: { xs: 3, md: 4 },
                    bgcolor: 'background.paper',
                    border: 1,
                    borderColor: 'divider',
                }}
            >
                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                    <MuiSkeleton variant="rounded" width={48} height={48} sx={{ borderRadius: 3 }} />
                    <Box flex={1}>
                        <MuiSkeleton variant="text" width="40%" height={28} />
                        <MuiSkeleton variant="text" width="25%" height={18} />
                    </Box>
                </Stack>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
                        gap: 2,
                    }}
                >
                    {[1, 2, 3, 4].map((i) => (
                        <Box key={i} sx={{ textAlign: 'center', p: 2 }}>
                            <MuiSkeleton variant="circular" width={48} height={48} sx={{ mx: 'auto', mb: 1 }} />
                            <MuiSkeleton variant="text" width="50%" height={28} sx={{ mx: 'auto' }} />
                            <MuiSkeleton variant="text" width="70%" height={16} sx={{ mx: 'auto' }} />
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export const SkeletonReportList = ({ items = 4 }) => {
    return (
        <Stack spacing={{ xs: 1.25, sm: 2 }} sx={{ width: '100%' }}>
            {Array.from({ length: items }, (_, index) => index).map((index) => (
                <Box
                    key={`report-skeleton-${index}`}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: { xs: 1.5, sm: 2 },
                        p: { xs: 1.5, sm: 2 },
                        borderRadius: 2,
                        border: (theme) => `1px solid ${theme.palette.divider}`,
                        bgcolor: 'background.paper',
                    }}
                >
                    <MuiSkeleton variant="circular" width={{ xs: 40, sm: 48 }} height={{ xs: 40, sm: 48 }} />
                    <Stack spacing={0.75} sx={{ flex: 1 }}>
                        <MuiSkeleton variant="text" width="30%" height={18} />
                        <MuiSkeleton variant="text" width="85%" height={18} />
                    </Stack>
                    <MuiSkeleton variant="rectangular" width={{ xs: 60, sm: 90 }} height={{ xs: 18, sm: 24 }} sx={{ borderRadius: '999px' }} />
                </Box>
            ))}
        </Stack>
    );
};

// ============================================================================
// FACT CHECK DASHBOARD - Matches FactCheckDashboard/index.jsx exactly
// ============================================================================
export const SkeletonFactCheckDashboard = () => {
    return (
        <Box sx={{ width: '100%' }}>
            {/* ReportHeader skeleton */}
            <Box
                sx={{
                    p: { xs: 2.5, sm: 3, md: 4 },
                    borderRadius: { xs: 3, md: 4 },
                    bgcolor: 'background.paper',
                    mb: 3,
                    border: 1,
                    borderColor: 'divider',
                }}
            >
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }} justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="center">
                        <MuiSkeleton variant="rounded" width={48} height={48} sx={{ borderRadius: 3 }} />
                        <Box>
                            <MuiSkeleton variant="text" width={180} height={32} />
                            <MuiSkeleton variant="text" width={220} height={20} />
                        </Box>
                    </Stack>
                    <Stack direction="row" spacing={1}>
                        <MuiSkeleton variant="rounded" width={100} height={36} sx={{ borderRadius: 2 }} />
                        <MuiSkeleton variant="rounded" width={100} height={36} sx={{ borderRadius: 2 }} />
                    </Stack>
                </Stack>
            </Box>

            {/* ExecutiveSummary skeleton */}
            <Box
                sx={{
                    p: { xs: 2.5, sm: 3, md: 4 },
                    borderRadius: { xs: 3, md: 4 },
                    bgcolor: 'background.paper',
                    mb: 3,
                    border: 1,
                    borderColor: 'divider',
                }}
            >
                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                    <MuiSkeleton variant="rounded" width={44} height={44} sx={{ borderRadius: 3 }} />
                    <MuiSkeleton variant="text" width={200} height={28} />
                </Stack>
                <Stack spacing={2}>
                    <MuiSkeleton variant="text" width="100%" height={20} />
                    <MuiSkeleton variant="text" width="100%" height={20} />
                    <MuiSkeleton variant="text" width="85%" height={20} />
                    <Stack direction="row" spacing={2} mt={1}>
                        <MuiSkeleton variant="rounded" width={100} height={32} sx={{ borderRadius: 99 }} />
                        <MuiSkeleton variant="rounded" width={120} height={32} sx={{ borderRadius: 99 }} />
                    </Stack>
                </Stack>
            </Box>

            {/* Main Content Grid - 380px/420px + 1fr */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '380px 1fr', lg: '420px 1fr' },
                    gap: { xs: 2, sm: 3 },
                    alignItems: 'start',
                }}
            >
                {/* Left Column - ContentPreview (sticky) */}
                <Box
                    sx={{
                        position: { md: 'sticky' },
                        top: { md: 100 },
                        p: { xs: 2, sm: 3 },
                        borderRadius: { xs: 3, md: 4 },
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                    }}
                >
                    <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                        <MuiSkeleton variant="rounded" width={44} height={44} sx={{ borderRadius: 3 }} />
                        <MuiSkeleton variant="text" width={140} height={28} />
                    </Stack>
                    {/* Media preview */}
                    <MuiSkeleton
                        variant="rounded"
                        width="100%"
                        height={200}
                        sx={{ borderRadius: 3, mb: 2 }}
                    />
                    {/* Content text */}
                    <MuiSkeleton variant="text" width="100%" height={20} />
                    <MuiSkeleton variant="text" width="100%" height={20} />
                    <MuiSkeleton variant="text" width="60%" height={20} />
                    {/* Metadata */}
                    <Stack direction="row" spacing={2} mt={2}>
                        <MuiSkeleton variant="rounded" width={80} height={24} sx={{ borderRadius: 99 }} />
                        <MuiSkeleton variant="rounded" width={100} height={24} sx={{ borderRadius: 99 }} />
                    </Stack>
                </Box>

                {/* Right Column - VerificationReport + EditSuggestions + ActionSelector */}
                <Stack spacing={3}>
                    {/* VerificationReport */}
                    <Box
                        sx={{
                            p: { xs: 2, sm: 3 },
                            borderRadius: { xs: 3, md: 4 },
                            bgcolor: 'background.paper',
                            border: 1,
                            borderColor: 'divider',
                        }}
                    >
                        <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                            <MuiSkeleton variant="rounded" width={44} height={44} sx={{ borderRadius: 3 }} />
                            <Box flex={1}>
                                <MuiSkeleton variant="text" width={180} height={28} />
                                <MuiSkeleton variant="text" width={120} height={18} />
                            </Box>
                        </Stack>
                        {/* Claims list */}
                        <Stack spacing={2}>
                            {[1, 2, 3].map((i) => (
                                <Box
                                    key={i}
                                    sx={{
                                        p: 2,
                                        borderRadius: 2,
                                        border: 1,
                                        borderColor: 'divider',
                                    }}
                                >
                                    <Stack direction="row" spacing={2} alignItems="flex-start">
                                        <MuiSkeleton variant="circular" width={24} height={24} />
                                        <Box flex={1}>
                                            <MuiSkeleton variant="text" width="90%" height={20} />
                                            <MuiSkeleton variant="text" width="70%" height={16} sx={{ mt: 1 }} />
                                        </Box>
                                        <MuiSkeleton variant="rounded" width={70} height={24} sx={{ borderRadius: 99 }} />
                                    </Stack>
                                </Box>
                            ))}
                        </Stack>
                    </Box>

                    {/* EditSuggestions */}
                    <Box
                        sx={{
                            p: { xs: 2, sm: 3 },
                            borderRadius: { xs: 3, md: 4 },
                            bgcolor: 'background.paper',
                            border: 1,
                            borderColor: 'divider',
                        }}
                    >
                        <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                            <MuiSkeleton variant="rounded" width={44} height={44} sx={{ borderRadius: 3 }} />
                            <MuiSkeleton variant="text" width={160} height={28} />
                        </Stack>
                        <Stack spacing={2}>
                            {[1, 2].map((i) => (
                                <Box
                                    key={`edit-suggestion-${i}`}
                                    sx={{
                                        p: 2,
                                        borderRadius: 2,
                                        bgcolor: 'action.hover',
                                    }}
                                >
                                    <MuiSkeleton variant="text" width="100%" height={20} />
                                    <MuiSkeleton variant="text" width="80%" height={20} />
                                </Box>
                            ))}
                        </Stack>
                    </Box>

                    {/* ActionSelector */}
                    <Box
                        sx={{
                            p: { xs: 2, sm: 3 },
                            borderRadius: { xs: 3, md: 4 },
                            bgcolor: 'background.paper',
                            border: 1,
                            borderColor: 'divider',
                        }}
                    >
                        <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                            <MuiSkeleton variant="rounded" width={44} height={44} sx={{ borderRadius: 3 }} />
                            <MuiSkeleton variant="text" width={140} height={28} />
                        </Stack>
                        <Stack direction="row" spacing={2} flexWrap="wrap">
                            {[1, 2, 3, 4].map((i) => (
                                <MuiSkeleton
                                    key={i}
                                    variant="rounded"
                                    width={120}
                                    height={44}
                                    sx={{ borderRadius: 2 }}
                                />
                            ))}
                        </Stack>
                    </Box>
                </Stack>
            </Box>
        </Box>
    );
};

// ============================================================================
// FEED PAGE - Matches Feed.jsx exactly with sidebar layout
// ============================================================================
export const SkeletonFeed = () => {
    return (
        <Box
            sx={{
                width: '100%',
                // Mobile: no padding for edge-to-edge posts (matches Feed.jsx line 453)
                p: { xs: 0, sm: 1, md: 1.5 },
                position: 'relative',
                zIndex: 1,
                // Prevent any layout shift animations
                transform: 'none',
                opacity: 1,
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: 1100,
                    mx: 'auto',
                    display: { xs: 'flex', lg: 'grid' },
                    flexDirection: { xs: 'column', lg: 'row' },
                    gridTemplateColumns: { lg: 'minmax(0, 470px) 300px' },
                    gap: { xs: 0, sm: 2, lg: 4 },
                    alignItems: 'start',
                    justifyContent: 'center',
                }}
            >
                {/* Main Feed Section */}
                <Box
                    component="section"
                    sx={{
                        width: '100%',
                        maxWidth: { xs: '100%', sm: 470 },
                        mx: 'auto',
                    }}
                >
                    {/* Feed Header - Hidden on mobile (Matches Feed.jsx lines 496-567) */}
                    <Box
                        sx={{
                            display: { xs: 'none', sm: 'flex' },
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            mb: 1.5,
                            pb: 1,
                            borderBottom: 1,
                            borderColor: 'divider',
                        }}
                    >
                        <Stack direction="row" spacing={1} alignItems="center">
                            <MuiSkeleton
                                variant="rounded"
                                width={32}
                                height={32}
                                sx={{ borderRadius: 1.5 }}
                            />
                            <Box>
                                <MuiSkeleton variant="text" width={100} height={24} />
                                <MuiSkeleton variant="text" width={150} height={14} />
                            </Box>
                        </Stack>
                        <MuiSkeleton variant="circular" width={32} height={32} />
                    </Box>

                    {/* Post Cards Skeleton - Matches Feed gap: { xs: 0.5, sm: 1.5 } (line 574) */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: { xs: 0.5, sm: 1.5 },
                        }}
                    >
                        {/* Mobile: show 1 card, Desktop: show 3 */}
                        {[1, 2, 3].map((i) => (
                            <Box
                                key={i}
                                sx={{
                                    display: i === 1 ? 'block' : { xs: 'none', sm: 'block' },
                                }}
                            >
                                <SkeletonPostCard />
                            </Box>
                        ))}
                    </Box>
                </Box>

                {/* Sidebar - Desktop only (Matches Feed.jsx lines 692-702) */}
                <Box
                    component="aside"
                    sx={{
                        display: { xs: 'none', lg: 'block' },
                        position: 'sticky',
                        top: 90,
                        pt: 3,
                    }}
                >
                    {/* Suggested Users Card */}
                    <Box
                        sx={{
                            p: 2.5,
                            borderRadius: 4,
                            bgcolor: 'background.paper',
                            border: 1,
                            borderColor: 'divider',
                            mb: 3,
                        }}
                    >
                        <MuiSkeleton variant="text" width="60%" height={24} sx={{ mb: 2 }} />
                        <Stack spacing={2}>
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Stack key={i} direction="row" spacing={1.5} alignItems="center">
                                    <MuiSkeleton variant="circular" width={44} height={44} />
                                    <Box flex={1}>
                                        <MuiSkeleton variant="text" width="70%" height={18} />
                                        <MuiSkeleton variant="text" width="50%" height={14} />
                                    </Box>
                                    <MuiSkeleton variant="rounded" width={70} height={30} sx={{ borderRadius: 2 }} />
                                </Stack>
                            ))}
                        </Stack>
                    </Box>

                    {/* Quick Stats Card */}
                    <Box
                        sx={{
                            p: 2.5,
                            borderRadius: 4,
                            bgcolor: 'background.paper',
                            border: 1,
                            borderColor: 'divider',
                            mb: 3,
                        }}
                    >
                        <MuiSkeleton variant="text" width="50%" height={24} sx={{ mb: 2 }} />
                        <Stack direction="row" justifyContent="space-between">
                            {[1, 2, 3].map((i) => (
                                <Box key={i} sx={{ textAlign: 'center' }}>
                                    <MuiSkeleton variant="text" width={40} height={28} sx={{ mx: 'auto' }} />
                                    <MuiSkeleton variant="text" width={50} height={14} sx={{ mx: 'auto' }} />
                                </Box>
                            ))}
                        </Stack>
                    </Box>

                    {/* Footer Links */}
                    <Box sx={{ px: 1 }}>
                        <Stack direction="row" spacing={0.75} flexWrap="wrap" sx={{ mb: 1 }}>
                            {[1, 2, 3, 4, 5].map((i) => (
                                <MuiSkeleton key={i} variant="text" width={50} height={12} />
                            ))}
                        </Stack>
                        <MuiSkeleton variant="text" width="40%" height={12} />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

// ============================================================================
// POST CARD SKELETON - Matches PostCard/index.jsx exactly
// ============================================================================
export const SkeletonPostCard = () => {
    return (
        <Box
            sx={{
                bgcolor: 'background.paper',
                // Match PostCard: borderRadius: 10px (1.25 spacing), with margins
                borderRadius: 1.25,
                border: 1,
                borderColor: 'divider',
                overflow: 'hidden',
                // Match PostCard margins exactly: margin: theme.spacing(0.75, 1)
                mx: { xs: 1, sm: 0 },
                mb: { xs: 0.75, sm: 1.25 },
                // Prevent layout shift - no transforms
                transform: 'none',
                opacity: 1,
            }}
        >
            {/* Header - matches StyledHeader: padding: theme.spacing(1, 1.5) */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 1.25,
                    p: '8px 12px',
                }}
            >
                <MuiSkeleton animation="pulse" variant="circular" width={32} height={32} sx={{ flexShrink: 0 }} />
                <Box flex={1}>
                    <MuiSkeleton animation="pulse" variant="text" width="35%" height={16} />
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 1 }}>
                    <MuiSkeleton animation="pulse" variant="rounded" width={60} height={20} sx={{ borderRadius: 1 }} />
                    <MuiSkeleton animation="pulse" variant="circular" width={24} height={24} />
                </Box>
            </Box>

            {/* Media Area - matches StyledMediaWrapper: aspectRatio: '4/5', maxHeight: none on mobile */}
            {/* Mobile: use calc to get proper 4:5 aspect ratio based on viewport width minus margins */}
            <MuiSkeleton
                animation="pulse"
                variant="rectangular"
                width="100%"
                sx={{
                    // Mobile: Calculate height based on (100vw - 16px margins) * 1.25 (4:5 ratio)
                    // This ensures the skeleton matches actual post image height
                    height: { xs: 'calc((100vw - 16px) * 1.25)', sm: 320, md: 350 },
                    maxHeight: { xs: 'none', sm: 320, md: 350 },
                }}
            />

            {/* Actions Bar - matches StyledActions */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    px: { xs: 1, sm: 1.5 },
                    py: { xs: 1, sm: 0.75 },
                    justifyContent: 'space-between',
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 1 }}>
                    <MuiSkeleton animation="pulse" variant="circular" width={28} height={28} />
                    <MuiSkeleton animation="pulse" variant="circular" width={28} height={28} />
                    <MuiSkeleton animation="pulse" variant="circular" width={28} height={28} />
                    <MuiSkeleton animation="pulse" variant="circular" width={28} height={28} />
                </Box>
                <MuiSkeleton animation="pulse" variant="circular" width={28} height={28} />
            </Box>

            {/* Content - matches PostCard content area: px: 1.5 */}
            <Box sx={{ px: 1.5, pb: 1.5 }}>
                <MuiSkeleton animation="pulse" variant="text" width="18%" height={16} sx={{ mb: 0.5 }} />
                <MuiSkeleton animation="pulse" variant="text" width="75%" height={16} />
                <MuiSkeleton animation="pulse" variant="text" width="45%" height={16} />
                <MuiSkeleton animation="pulse" variant="text" width="35%" height={14} sx={{ mt: 1 }} />
            </Box>
        </Box>
    );
};

// ============================================================================
// EXPLORE PAGE - Matches Explore.jsx exactly
// ============================================================================
export const SkeletonExplore = () => {
    return (
        <Box
            sx={{
                width: '100%',
                minHeight: '100vh',
                position: 'relative',
            }}
        >
            {/* Animated Background - Matches Explore.jsx */}
            <Box
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            <Box
                sx={{
                    position: 'relative',
                    zIndex: 1,
                    px: { xs: 0, sm: 2, md: 3 },
                    pb: { xs: 10, sm: 4 },
                }}
            >
                {/* Header Section - Matches Explore.jsx lines 242-388 */}
                <Box
                    sx={{
                        pt: { xs: 2, sm: 3 },
                        pb: { xs: 1.5, sm: 2 },
                        px: { xs: 2, sm: 0 },
                        mb: { xs: 2, sm: 3 },
                    }}
                >
                    {/* Page Title with Icon - Hidden on mobile (Matches lines 250-285) */}
                    <Box
                        sx={{
                            display: { xs: 'none', sm: 'flex' },
                            alignItems: 'center',
                            gap: 1.5,
                            mb: 2,
                        }}
                    >
                        <MuiSkeleton
                            variant="rounded"
                            width={36}
                            height={36}
                            sx={{ borderRadius: 2 }}
                        />
                        <MuiSkeleton variant="text" width={120} height={36} />
                    </Box>

                    {/* Search Bar - Pill shaped (Matches lines 288-352) */}
                    <Box
                        sx={{
                            maxWidth: 600,
                            mx: 'auto',
                            mb: { xs: 1.5, sm: 2 },
                        }}
                    >
                        <MuiSkeleton
                            variant="rounded"
                            height={{ xs: 40, sm: 48 }}
                            sx={{
                                borderRadius: '9999px',
                            }}
                        />
                    </Box>

                    {/* Tabs - Content and Users (Matches lines 355-387) */}
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 0,
                            minHeight: { xs: 40, sm: 48 },
                        }}
                    >
                        {['Content', 'Users'].map((tab, index) => (
                            <Box
                                key={tab}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    minWidth: { xs: 100, sm: 140 },
                                    minHeight: { xs: 40, sm: 48 },
                                    px: 2,
                                    position: 'relative',
                                    borderBottom: index === 0 ? 3 : 0,
                                    borderColor: index === 0 ? 'primary.main' : 'transparent',
                                }}
                            >
                                <MuiSkeleton variant="text" width={80} height={24} />
                            </Box>
                        ))}
                    </Box>
                </Box>

                {/* Content Grid - Matches Explore.jsx lines 442-470 */}
                <Box
                    sx={{
                        display: 'grid',
                        gap: { xs: 0.5, sm: 2 },
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, 1fr)',
                            md: 'repeat(3, 1fr)',
                            lg: 'repeat(4, 1fr)',
                        },
                        maxWidth: 1400,
                        mx: 'auto',
                        px: { xs: 0, sm: 0 },
                    }}
                >
                    {Array.from({ length: 12 }).map((_, i) => (
                        <SkeletonPostCard key={i} />
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

// ============================================================================
// PROFILE PAGE - Matches Profile/index.jsx exactly
// ============================================================================
export const SkeletonProfile = () => {
    return (
        <Box sx={{ maxWidth: 1200, margin: '0 auto', padding: { xs: 2, sm: 3 } }}>
            {/* Profile Header - Match actual layout exactly (ProfileHeader.jsx lines 103-113) */}
            <Box
                sx={{
                    position: 'relative',
                    borderRadius: { xs: 3, sm: 4 },
                    overflow: 'hidden',
                    marginBottom: { xs: 1.5, sm: 2 },
                }}
            >
                {/* Background gradient header */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: { xs: 100, sm: 140 },
                        bgcolor: 'action.hover',
                    }}
                />

                {/* Main content */}
                <Box
                    sx={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        paddingTop: { xs: 5, sm: 7 },
                        paddingBottom: { xs: 1.5, sm: 3 },
                        paddingX: { xs: 1.5, sm: 3 },
                    }}
                >
                    {/* Avatar with ring - Centered */}
                    <Box sx={{ position: 'relative', marginBottom: 2 }}>
                        <MuiSkeleton
                            variant="circular"
                            sx={{
                                width: { xs: 84, sm: 94 },
                                height: { xs: 84, sm: 94 },
                            }}
                        />
                    </Box>

                    {/* Username + Verification - Centered */}
                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        justifyContent="center"
                        sx={{ mb: 1.5 }}
                    >
                        <MuiSkeleton variant="text" width={140} height={32} />
                        <MuiSkeleton variant="circular" width={20} height={20} />
                    </Stack>

                    {/* Stats Row - Centered */}
                    <Stack
                        direction="row"
                        spacing={{ xs: 3, sm: 4 }}
                        sx={{
                            mb: 2,
                            justifyContent: 'center',
                        }}
                    >
                        {['Posts', 'Followers', 'Following'].map((stat) => (
                            <Box key={stat} sx={{ textAlign: 'center' }}>
                                <MuiSkeleton variant="text" width={40} height={24} sx={{ mx: 'auto' }} />
                                <MuiSkeleton variant="text" width={60} height={16} sx={{ mx: 'auto' }} />
                            </Box>
                        ))}
                    </Stack>

                    {/* Full name - Centered */}
                    <MuiSkeleton
                        variant="text"
                        width={120}
                        height={22}
                        sx={{ mb: 0.5, mx: 'auto' }}
                    />

                    {/* Bio - Centered */}
                    <MuiSkeleton
                        variant="text"
                        width="60%"
                        height={18}
                        sx={{ mb: 0.5, mx: 'auto' }}
                    />
                    <MuiSkeleton
                        variant="text"
                        width="45%"
                        height={18}
                        sx={{ mb: 2.5, mx: 'auto' }}
                    />

                    {/* Action Buttons - Centered */}
                    <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{ justifyContent: 'center' }}
                    >
                        <MuiSkeleton variant="rounded" width={110} height={40} sx={{ borderRadius: '9999px' }} />
                        <MuiSkeleton variant="rounded" width={110} height={40} sx={{ borderRadius: '9999px' }} />
                    </Stack>
                </Box>
            </Box>

            {/* Tabs - Posts / Saved */}
            <Box
                sx={{
                    borderBottom: 1,
                    borderColor: 'divider',
                    mb: 3,
                }}
            >
                <Stack
                    direction="row"
                    spacing={0}
                    justifyContent="center"
                >
                    <Box sx={{ px: 4, py: 1.5, borderBottom: 2, borderColor: 'primary.main' }}>
                        <MuiSkeleton variant="text" width={60} height={24} />
                    </Box>
                    <Box sx={{ px: 4, py: 1.5 }}>
                        <MuiSkeleton variant="text" width={60} height={24} />
                    </Box>
                </Stack>
            </Box>

            {/* AI Search Bar - Own Profile (Matches AISearchSection.jsx) */}
            <Box
                sx={{
                    width: '100%',
                    maxWidth: { xs: '100%', sm: 520 },
                    margin: '0 auto',
                    marginTop: { xs: 1, sm: 2 },
                    marginBottom: { xs: 1.5, sm: 2 },
                    px: { xs: 0, sm: 0 },
                }}
            >
                <MuiSkeleton
                    variant="rounded"
                    height={40}
                    sx={{
                        borderRadius: '9999px',
                    }}
                />
            </Box>

            {/* Content Grid - 3 columns on desktop */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(3, 1fr)',
                        sm: 'repeat(3, 1fr)',
                        md: 'repeat(3, 1fr)',
                    },
                    gap: { xs: 0.5, sm: 1 },
                }}
            >
                {Array.from({ length: 9 }).map((_, i) => (
                    <MuiSkeleton
                        key={i}
                        variant="rectangular"
                        sx={{
                            aspectRatio: '1/1',
                            borderRadius: { xs: 0, sm: 1 },
                        }}
                    />
                ))}
            </Box>
        </Box>
    );
};

// ============================================================================
// UTILITY SKELETONS
// ============================================================================
export const SkeletonText = ({ variant = 'medium', className = '' }) => {
    const widthMap = {
        short: '30%',
        medium: '50%',
        long: '85%',
        title: '50%',
        subtitle: '30%',
    };

    const heightMap = {
        short: 18,
        medium: 18,
        long: 18,
        title: 36,
        subtitle: 20,
    };

    return (
        <MuiSkeleton
            variant="text"
            width={widthMap[variant] || '50%'}
            height={heightMap[variant] || 18}
            sx={{ mb: variant === 'title' ? 3 : variant === 'subtitle' ? 2 : 1.25 }}
            className={className}
        />
    );
};

// ============================================================================
// NOTIFICATIONS PAGE - Matches notification layout / NEED A CHECK ☹️
// ============================================================================
export const SkeletonNotifications = () => {
    return (
        <Box sx={{ maxWidth: 600, mx: 'auto', p: { xs: 2, sm: 3 } }}>
            {/* Header */}
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
                <MuiSkeleton variant="text" width={140} height={36} />
                <MuiSkeleton variant="rounded" width={100} height={32} sx={{ borderRadius: 2 }} />
            </Stack>

            {/* Notification Items */}
            <Stack spacing={0}>
                {Array.from({ length: 8 }).map((_, i) => (
                    <Box
                        key={i}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            p: 2,
                            borderBottom: 1,
                            borderColor: 'divider',
                        }}
                    >
                        <MuiSkeleton variant="circular" width={48} height={48} />
                        <Box flex={1}>
                            <MuiSkeleton variant="text" width="80%" height={18} />
                            <MuiSkeleton variant="text" width="40%" height={14} />
                        </Box>
                        <MuiSkeleton variant="rounded" width={44} height={44} sx={{ borderRadius: 1 }} />
                    </Box>
                ))}
            </Stack>
        </Box>
    );
};

// ============================================================================
// SETTINGS PAGE - Matches settings layout
// ============================================================================
export const SkeletonSettings = () => {
    return (
        <Box sx={{ maxWidth: 800, mx: 'auto', p: { xs: 2, sm: 3, md: 4 } }}>
            {/* Header */}
            <MuiSkeleton variant="text" width={120} height={40} sx={{ mb: 3 }} />

            {/* Settings Sections */}
            {[1, 2, 3].map((section) => (
                <Box
                    key={section}
                    sx={{
                        p: { xs: 2, sm: 3 },
                        borderRadius: 3,
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                        mb: 3,
                    }}
                >
                    <MuiSkeleton variant="text" width={150} height={28} sx={{ mb: 2 }} />
                    <Stack spacing={2}>
                        {[1, 2, 3].map((item) => (
                            <Stack key={item} direction="row" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <MuiSkeleton variant="text" width={140} height={20} />
                                    <MuiSkeleton variant="text" width={200} height={16} />
                                </Box>
                                <MuiSkeleton variant="rounded" width={50} height={28} sx={{ borderRadius: 99 }} />
                            </Stack>
                        ))}
                    </Stack>
                </Box>
            ))}
        </Box>
    );
};

// ============================================================================
// CREATE POST SKELETON - Matches CreatePost/CreateReel layout
// ============================================================================
export const SkeletonCreateContent = () => {
    return (
        <Box sx={{ maxWidth: 700, mx: 'auto', p: { xs: 2, sm: 3, md: 4 } }}>
            {/* Header */}
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
                <MuiSkeleton variant="text" width={150} height={36} />
                <MuiSkeleton variant="rounded" width={100} height={40} sx={{ borderRadius: 2 }} />
            </Stack>

            {/* Upload Area */}
            <Box
                sx={{
                    p: 4,
                    borderRadius: 4,
                    border: 2,
                    borderStyle: 'dashed',
                    borderColor: 'divider',
                    mb: 3,
                    textAlign: 'center',
                }}
            >
                <MuiSkeleton variant="circular" width={64} height={64} sx={{ mx: 'auto', mb: 2 }} />
                <MuiSkeleton variant="text" width="60%" height={24} sx={{ mx: 'auto' }} />
                <MuiSkeleton variant="text" width="40%" height={18} sx={{ mx: 'auto' }} />
            </Box>

            {/* Caption Input */}
            <Box sx={{ mb: 3 }}>
                <MuiSkeleton variant="text" width={80} height={20} sx={{ mb: 1 }} />
                <MuiSkeleton variant="rounded" height={120} sx={{ borderRadius: 2 }} />
            </Box>

            {/* Options */}
            <Stack spacing={2}>
                {[1, 2].map((i) => (
                    <Stack key={i} direction="row" alignItems="center" justifyContent="space-between">
                        <MuiSkeleton variant="text" width={120} height={20} />
                        <MuiSkeleton variant="rounded" width={50} height={28} sx={{ borderRadius: 99 }} />
                    </Stack>
                ))}
            </Stack>
        </Box>
    );
};

// ============================================================================
// REEL PLAYER SKELETON - Matches Reels page layout
// ============================================================================
export const SkeletonReels = () => {
    return (
        <Box
            sx={{
                width: '100%',
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'background.default',
            }}
        >
            <Box
                sx={{
                    width: { xs: '100%', sm: 400 },
                    maxWidth: 400,
                    aspectRatio: '9/16',
                    position: 'relative',
                }}
            >
                <MuiSkeleton
                    variant="rectangular"
                    width="100%"
                    height="100%"
                    sx={{ borderRadius: { xs: 0, sm: 3 } }}
                />
                {/* Overlay actions */}
                <Box
                    sx={{
                        position: 'absolute',
                        right: 12,
                        bottom: 100,
                    }}
                >
                    <Stack spacing={2}>
                        {[1, 2, 3, 4].map((i) => (
                            <MuiSkeleton key={i} variant="circular" width={44} height={44} />
                        ))}
                    </Stack>
                </Box>
                {/* User info overlay */}
                <Box
                    sx={{
                        position: 'absolute',
                        left: 12,
                        bottom: 24,
                        right: 80,
                    }}
                >
                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                        <MuiSkeleton variant="circular" width={36} height={36} />
                        <MuiSkeleton variant="text" width={100} height={20} />
                    </Stack>
                    <MuiSkeleton variant="text" width="90%" height={16} />
                    <MuiSkeleton variant="text" width="60%" height={16} />
                </Box>
            </Box>
        </Box>
    );
};
