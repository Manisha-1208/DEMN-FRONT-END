import { useState, useEffect, useCallback, memo, lazy, Suspense } from 'react';
import { Box, Alert, AlertTitle, Button, Container, Skeleton } from '@mui/material';
import { SkeletonAnalyticsDashboard } from '../../components/feedback';
import { Error as ErrorIcon } from '@mui/icons-material';
import { analyticsAPI, factCheckAPI } from '../../services/api';
import { useNotifications } from '../../context/NotificationContext';

// Components - Eagerly loaded (lightweight)
import AnalyticsHeader from './components/AnalyticsHeader';
import TimeRangeSelector from './components/TimeRangeSelector';
import OverviewCards from './components/OverviewCards';

// Components - Lazy loaded (chart-heavy)
const EngagementChart = lazy(() => import('./components/EngagementChart'));
const VerificationPieChart = lazy(() => import('./components/VerificationPieChart'));
const FactCheckReportsList = lazy(() => import('./components/FactCheckReportsList'));
const TopContent = lazy(() => import('./components/TopContent'));
const PlatformStats = lazy(() => import('./components/PlatformStats'));

// Chart fallback skeleton
const ChartSkeleton = () => (
    <Skeleton
        animation={false}
        variant="rounded"
        width="100%"
        height={400}
        sx={{ borderRadius: 4 }}
    />
);

// Utils
import { getUserIdFromToken } from './utils/helpers';

const Analytics = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [timeRange, setTimeRange] = useState(30);

    const [userStats, setUserStats] = useState(null);
    const [factCheckStats, setFactCheckStats] = useState(null);
    const [myReports, setMyReports] = useState([]);
    const [reportsLoading, setReportsLoading] = useState(false);

    const { showSnackbar } = useNotifications();

    const loadAnalytics = useCallback(async () => {
        const userId = getUserIdFromToken();
        if (!userId) {
            const errorMsg = 'Please login to view analytics';
            setError(errorMsg);
            showSnackbar(errorMsg, 'error');
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const [userAnalytics, factCheck] = await Promise.all([
                analyticsAPI.getUserAnalytics(userId, timeRange),
                analyticsAPI.getFactCheckStats(timeRange),
            ]);

            setUserStats(userAnalytics.data);
            setFactCheckStats(factCheck.data);
        } catch (err) {
            console.error('Error loading analytics:', err);
            const errorMsg = err.response?.data?.error || 'Failed to load analytics';
            setError(errorMsg);
            showSnackbar(errorMsg, 'error');
        } finally {
            setLoading(false);
        }
    }, [timeRange, showSnackbar]);

    const loadReports = useCallback(async () => {
        setReportsLoading(true);
        try {
            const response = await factCheckAPI.getMyReports();
            setMyReports(response.data.reports || []);
        } catch (err) {
            console.error('Error loading reports:', err);
        } finally {
            setReportsLoading(false);
        }
    }, []);

    useEffect(() => {
        document.title = 'Analytics Dashboard | D.E.M.N';
        loadAnalytics();
        loadReports();
    }, [loadAnalytics, loadReports]);

    if (loading) {
        return (
            <Box
                sx={{
                    width: '100%',
                    minHeight: '100vh',
                    bgcolor: 'background.default',
                    paddingX: { xs: 2, sm: 3, md: 4 },
                    paddingY: { xs: 2, sm: 3, md: 4 },
                }}
            >
        <Container maxWidth="xl" disableGutters>
          <SkeletonAnalyticsDashboard />
        </Container>
            </Box>
        );
    }

    if (error) {
        return (
            <Box
                sx={{
                    width: '100%',
                    minHeight: '100vh',
                    bgcolor: 'background.default',
                    paddingX: { xs: 2, sm: 3, md: 4 },
                    paddingY: { xs: 2, sm: 3, md: 4 },
                }}
            >
                <Container maxWidth="xl" disableGutters>
                    <Alert
                        severity="error"
                        icon={<ErrorIcon />}
                        sx={{
                            flexDirection: 'column',
                            alignItems: 'center',
                            minHeight: '300px',
                            justifyContent: 'center',
                            borderRadius: 3,
                            '& .MuiAlert-message': {
                                width: '100%',
                                textAlign: 'center',
                            },
                        }}
                    >
                        <AlertTitle sx={{ fontSize: '20px', marginBottom: 1, fontWeight: 700 }}>
                            Error Loading Analytics
                        </AlertTitle>
                        <Box sx={{ fontSize: '16px', marginBottom: 2, color: 'text.secondary' }}>
                            {error}
                        </Box>
                        <Button variant="contained" onClick={loadAnalytics} size="large">
                            Retry
                        </Button>
                    </Alert>
                </Container>
            </Box>
        );
    }

    if (!userStats) return null;

    return (
        <Box
            sx={{
                width: '100%',
                minHeight: '100vh',
                bgcolor: 'background.default',
                paddingX: { xs: 2, sm: 3, md: 4 },
                paddingY: { xs: 2, sm: 3, md: 4 },
                boxSizing: 'border-box',
            }}
        >
            <Container maxWidth="xl" disableGutters>
                {/* Header */}
                <AnalyticsHeader timeRange={timeRange} />

                {/* Time Range Selector */}
                <TimeRangeSelector timeRange={timeRange} setTimeRange={setTimeRange} />

                {/* Overview Cards */}
                <OverviewCards userStats={userStats} />

                {/* Charts Row */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', lg: '1.2fr 1fr' },
                        gap: { xs: 2, sm: 3 },
                        marginTop: { xs: 2, sm: 3 },
                        marginBottom: { xs: 2, sm: 3 },
                    }}
                >
                    <Box sx={{ width: '100%', minWidth: 0 }}>
                        <Suspense fallback={<ChartSkeleton />}>
                            <EngagementChart userStats={userStats} />
                        </Suspense>
                    </Box>

                    <Box sx={{ width: '100%', minWidth: 0 }}>
                        <Suspense fallback={<ChartSkeleton />}>
                            <VerificationPieChart userStats={userStats} />
                        </Suspense>
                    </Box>
                </Box>

                {/* Reports and Top Content Row */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
                        gap: { xs: 2, sm: 3 },
                        marginBottom: { xs: 2, sm: 3 },
                    }}
                >
                    <Box sx={{ width: '100%', minWidth: 0 }}>
                        <Suspense fallback={<ChartSkeleton />}>
                            <FactCheckReportsList reports={myReports} loading={reportsLoading} />
                        </Suspense>
                    </Box>

                    <Box sx={{ width: '100%', minWidth: 0 }}>
                        <Suspense fallback={<ChartSkeleton />}>
                            <TopContent topContent={userStats.top_content} />
                        </Suspense>
                    </Box>
                </Box>

                {/* Platform Stats */}
                {factCheckStats && (
                    <Box sx={{ width: '100%', minWidth: 0 }}>
                        <Suspense fallback={<ChartSkeleton />}>
                            <PlatformStats factCheckStats={factCheckStats} />
                        </Suspense>
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default memo(Analytics);