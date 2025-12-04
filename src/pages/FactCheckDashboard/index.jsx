import { useState, useEffect, useCallback, memo, lazy, Suspense, useRef, useMemo, startTransition } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useNotifications } from '../../context/NotificationContext';
import { Box, useTheme, alpha, Container, Stack, Typography, CircularProgress } from '@mui/material';
import { factCheckAPI, postsAPI, reelsAPI } from '../../services/api';
import ReportHeader from './components/ReportHeader';
import ContentPreview from './components/ContentPreview';
import ExecutiveSummary from './components/ExecutiveSummary';
import VerificationReport from './components/VerificationReport';
import EditSuggestions from './components/EditSuggestions';
import ActionSelector from './components/ActionSelector';
const TextModal = lazy(() => import('./components/TextModal'));

// Utils
import { updateFeedCache } from './utils/helpers';

const FactCheckDashboard = () => {
    const { type, id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { showSnackbar } = useNotifications();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [factCheck, setFactCheck] = useState(null);
    const [content, setContent] = useState(null);
    const [selectedAction, setSelectedAction] = useState(null);
    const [error, setError] = useState('');
    const [progressStage, setProgressStage] = useState('');

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('');
    const [modalContent, setModalContent] = useState('');

    // Memoize modal handler to prevent unnecessary re-renders
    const showInModal = useCallback((title, content) => {
        setModalTitle(title);
        setModalContent(content);
        setIsModalOpen(true);
    }, []);

    // Use ref to track polling interval
    const pollIntervalRef = useRef(null);

    const fetchContent = useCallback(() => {
        const loadData = async () => {
            try {
                setLoading(true);

                const contentResponse =
                    type === 'post'
                        ? await postsAPI.getPost(id)
                        : await reelsAPI.getReel(id);

                const contentData = contentResponse.data[type];
                setContent(contentData);

                const factCheckResponse =
                    type === 'post'
                        ? await factCheckAPI.getPostFactCheckStatus(id)
                        : await factCheckAPI.getReelFactCheckStatus(id);

                const fcData = factCheckResponse.data.fact_check;

                if (fcData) {
                    // Use startTransition for non-urgent updates
                    startTransition(() => {
                        setFactCheck(fcData);
                        setLoading(false);
                        setProcessing(false);
                    });
                    // Clear any existing polling
                    if (pollIntervalRef.current) {
                        clearInterval(pollIntervalRef.current);
                        pollIntervalRef.current = null;
                    }
                } else {
                    setLoading(false);
                    startTransition(() => {
                        setProcessing(true);
                        setProgressStage('AI is analyzing your content. This may take a moment...');
                    });

                    // Clear any existing interval before starting new one
                    if (pollIntervalRef.current) {
                        clearInterval(pollIntervalRef.current);
                    }

                    // Use requestAnimationFrame for smoother polling
                    let pollCount = 0;
                    const maxPolls = 60; // Max 3 minutes (60 * 3s)

                    pollIntervalRef.current = setInterval(async () => {
                        pollCount++;
                        if (pollCount > maxPolls) {
                            clearInterval(pollIntervalRef.current);
                            pollIntervalRef.current = null;
                            setProcessing(false);
                            setError('Fact-check is taking longer than expected. Please refresh the page.');
                            return;
                        }

                        try {
                            const statusResp =
                                type === 'post'
                                    ? await factCheckAPI.getPostFactCheckStatus(id)
                                    : await factCheckAPI.getReelFactCheckStatus(id);

                            const newFcData = statusResp.data.fact_check;

                            if (newFcData) {
                                clearInterval(pollIntervalRef.current);
                                pollIntervalRef.current = null;
                                startTransition(() => {
                                    setFactCheck(newFcData);
                                    setProcessing(false);
                                });
                            }
                        } catch (pollErr) {
                            console.warn('Dashboard poll error:', pollErr);
                        }
                    }, 3000);
                }
            } catch (err) {
                const errorMsg = 'Failed to load content';
                setError(errorMsg);
                showSnackbar(errorMsg, 'error');
                setLoading(false);
                if (pollIntervalRef.current) {
                    clearInterval(pollIntervalRef.current);
                    pollIntervalRef.current = null;
                }
            }
        };

        loadData();
    }, [type, id, showSnackbar]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (pollIntervalRef.current) {
                clearInterval(pollIntervalRef.current);
                pollIntervalRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        document.title = 'Fact Check Report | Creator Dashboard';
        fetchContent();
    }, [fetchContent]);

    const handleApprove = useCallback(async () => {
        if (!selectedAction) {
            showSnackbar('Please select an option', 'error');
            return;
        }
        try {
            setIsSubmitting(true);

            const response = await (type === 'post'
                ? factCheckAPI.approvePost(id, selectedAction)
                : factCheckAPI.approveReel(id, selectedAction));

            if (selectedAction === 'cancel') {
                showSnackbar('Content deleted successfully', 'success');
                navigate('/feed', { replace: true });
            } else {
                const approvedItem = response.data[type];
                if (approvedItem) {
                    const itemWithMeta = { ...approvedItem, type: type };
                    updateFeedCache(queryClient, itemWithMeta);
                }

                if (selectedAction === 'apply_ai_fix') {
                    showSnackbar('AI corrections applied! Content published! 🎉', 'success');
                } else {
                    showSnackbar('Content published successfully! 🎉', 'success');
                }

                navigate('/feed', { replace: true });
            }
        } catch (err) {
            const errorMsg = 'Failed to process action';
            setError(errorMsg);
            showSnackbar(errorMsg, 'error');
            setIsSubmitting(false);
        }
    }, [selectedAction, type, id, showSnackbar, navigate, queryClient]);

    // Memoize background style to avoid recalculation - MUST be before any conditional returns
    const backgroundStyle = useMemo(() => ({
        width: '100%',
        minHeight: '100vh',
        background: isDark
            ? `linear-gradient(180deg, ${alpha(theme.palette.background.default, 1)} 0%, ${alpha(theme.palette.background.paper, 0.5)} 100%)`
            : `linear-gradient(180deg, ${alpha(theme.palette.grey[50], 1)} 0%, ${alpha('#fff', 1)} 100%)`,
        paddingBottom: 6,
        // Keep decorative glows inside viewport on small screens
        overflowX: 'hidden',
        position: 'relative',
        // Use will-change for smoother scrolling
        willChange: 'scroll-position',
    }), [isDark, theme]);

    if (loading) {
        return (
            <Box
                sx={{
                    width: '100%',
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isDark
                        ? alpha(theme.palette.background.default, 0.9)
                        : alpha(theme.palette.grey[50], 0.9),
                    px: 2,
                }}
            >
                <Stack spacing={2} alignItems="center" textAlign="center">
                    <CircularProgress size={48} thickness={4} />
                    <Typography variant="h6" fontWeight={700}>
                        Preparing your fact-check report…
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Thanks for your patience while we fetch the latest AI analysis.
                    </Typography>
                </Stack>
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ width: '100%' }}>
                <Box
                    sx={{
                        maxWidth: 1200,
                        margin: { xs: '12px auto', sm: '18px auto', md: '22px auto' },
                        padding: 3,
                        borderRadius: 3,
                        bgcolor: alpha(theme.palette.error.main, 0.1),
                        color: 'error.main',
                        border: `1px solid ${alpha(theme.palette.error.main, 0.3)}`,
                        fontWeight: 600,
                    }}
                >
                    {error}
                </Box>
            </Box>
        );
    }

    return (
        <Box sx={backgroundStyle}>
            <Container
                maxWidth="lg"
                sx={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: { xs: 2, sm: 3, md: 4 },
                    paddingTop: { xs: 2, sm: 3, md: 4 },
                    // Prevent layout shifts
                    minHeight: '100vh',
                    // Allow decorative glows and shadows to render fully on mobile
                    overflow: 'visible',
                }}
            >
                <Box>
                    {/* Report Header */}
                    <ReportHeader
                        type={type}
                        id={id}
                        processing={processing}
                        progressStage={progressStage}
                        createdAt={content?.created_at}
                    />

                    {!processing && factCheck && (
                        <>
                            {/* Executive Summary */}
                            <ExecutiveSummary factCheck={factCheck} />

                            {/* Main Content Grid */}
                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: { xs: '1fr', md: '380px 1fr', lg: '420px 1fr' },
                                    gap: { xs: 2.5, md: 3 },
                                    marginTop: 3,
                                    width: '100%',
                                }}
                            >
                                {/* Left: Content Preview (Sticky) */}
                                <ContentPreview
                                    type={type}
                                    content={content}
                                    factCheck={factCheck}
                                    showInModal={showInModal}
                                />

                                {/* Right: Analysis & Actions */}
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
                                    {/* Verification Report */}
                                    {factCheck.verification_results && factCheck.verification_results.length > 0 && (
                                        <VerificationReport
                                            verificationResults={factCheck.verification_results}
                                            showInModal={showInModal}
                                        />
                                    )}

                                    {/* AI Edit Suggestions */}
                                    {factCheck.edit_suggestions && factCheck.edit_suggestions.length > 0 && (
                                        <EditSuggestions editSuggestions={factCheck.edit_suggestions} />
                                    )}

                                    {/* Action Selector */}
                                    <ActionSelector
                                        selectedAction={selectedAction}
                                        setSelectedAction={setSelectedAction}
                                        hasEditSuggestions={factCheck.edit_suggestions?.length > 0}
                                        onApprove={handleApprove}
                                        isSubmitting={isSubmitting}
                                    />
                                </Box>
                            </Box>
                        </>
                    )}
                </Box>

                {/* Text Modal */}
                <Suspense fallback={null}>
                    <TextModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        title={modalTitle}
                        content={modalContent}
                    />
                </Suspense>
            </Container>
        </Box>
    );
};

export default memo(FactCheckDashboard);