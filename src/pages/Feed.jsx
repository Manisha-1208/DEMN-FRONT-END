import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ExploreIcon from "@mui/icons-material/Explore";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import RefreshIcon from "@mui/icons-material/Refresh";
import VerifiedIcon from "@mui/icons-material/Verified";
import {
	Avatar,
	alpha,
	Box,
	Button,
	Fab,
	IconButton,
	Link,
	Stack,
	Tooltip,
	Typography,
	useMediaQuery,
	useTheme,
	Zoom,
} from "@mui/material";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import AIConsentModal from "../components/AIConsentModal";
import { EmptyState, SkeletonFeed } from "../components/feedback";
import PostCard from "../components/PostCard";
import { useNotifications } from "../context/NotificationContext";
import { useInfiniteContent } from "../hooks/useInfiniteContent";
import useLocalStorage from "../hooks/useLocalStorage";
import { postsAPI, reelsAPI, socialAPI } from "../services/api";

// =============================================================================
// SIDEBAR COMPONENT (Memoized - only renders on desktop)
// =============================================================================
const Sidebar = memo(({ profiles, stats, itemCount, onNavigate }) => (
	<Box
		component="aside"
		sx={{
			display: { xs: "none", lg: "block" },
			position: "sticky",
			top: 90,
			pt: 3,
		}}
	>
		{/* Suggested Creators */}
		<Box sx={{ position: "relative" }}>
			<Box
				sx={{
					position: "absolute",
					top: -50,
					right: -50,
					width: 100,
					height: 100,
					borderRadius: "50%",
					background: (theme) =>
						`radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.15)} 0%, transparent 70%)`,
				}}
			/>

			<Box
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					mb: 2.5,
				}}
			>
				<Typography
					variant="subtitle1"
					sx={{ fontWeight: 700, fontSize: "0.95rem" }}
				>
					Suggested Creators
				</Typography>
				<Button
					component={RouterLink}
					to="/explore"
					variant="text"
					size="small"
					sx={{
						color: "primary.main",
						fontWeight: 600,
						fontSize: "0.8rem",
						minWidth: "auto",
						px: 1,
					}}
				>
					See All
				</Button>
			</Box>

			<Stack spacing={2} component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
				{profiles.map((profile) => (
					<Box
						key={profile.username}
						component="li"
						onClick={() => onNavigate(profile.username)}
						sx={{
							display: "flex",
							alignItems: "center",
							gap: 1.5,
							p: 1,
							mx: -1,
							borderRadius: 2,
							cursor: "pointer",
							transition: "all 0.15s ease",
							"&:hover": {
								bgcolor: (theme) => alpha(theme.palette.action.hover, 0.5),
								transform: "translateX(4px)",
							},
						}}
					>
						<Box sx={{ position: "relative" }}>
							<Avatar
								src={profile.avatar}
								alt={profile.username}
								sx={{
									width: 48,
									height: 48,
									border: (theme) =>
										`2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
									fontWeight: 600,
								}}
							>
								{profile.username.charAt(0).toUpperCase()}
							</Avatar>
							{profile.isVerified && (
								<Box
									sx={{
										position: "absolute",
										bottom: -2,
										right: -2,
										width: 18,
										height: 18,
										borderRadius: "50%",
										bgcolor: "background.paper",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
									}}
								>
									<VerifiedIcon sx={{ color: "primary.main", fontSize: 14 }} />
								</Box>
							)}
						</Box>
						<Box sx={{ flex: 1, minWidth: 0 }}>
							<Typography
								variant="body2"
								sx={{
									fontWeight: 600,
									overflow: "hidden",
									textOverflow: "ellipsis",
									whiteSpace: "nowrap",
								}}
							>
								@{profile.username}
							</Typography>
							<Typography
								variant="caption"
								sx={{
									color: "text.secondary",
									display: "block",
									overflow: "hidden",
									textOverflow: "ellipsis",
									whiteSpace: "nowrap",
								}}
							>
								{profile.name}
							</Typography>
						</Box>
						<Button
							component={RouterLink}
							to={`/profile/${profile.username}`}
							variant="contained"
							size="small"
							onClick={(e) => e.stopPropagation()}
							sx={{
								minWidth: "auto",
								px: 2,
								py: 0.5,
								fontSize: "0.75rem",
								fontWeight: 600,
								borderRadius: 2,
								textTransform: "none",
							}}
						>
							View
						</Button>
					</Box>
				))}
			</Stack>
		</Box>

		{/* Quick Stats */}
		<Box sx={{ mt: 2 }}>
			<Typography
				variant="caption"
				sx={{
					color: "text.secondary",
					fontWeight: 600,
					textTransform: "uppercase",
					letterSpacing: 0.5,
					display: "block",
					mb: 1.5,
				}}
			>
				Feed Activity
			</Typography>
			<Stack direction="row" spacing={2} justifyContent="space-around">
				<Box sx={{ textAlign: "center" }}>
					<Typography
						variant="h6"
						sx={{ fontWeight: 700, color: "primary.main" }}
					>
						{stats.totalLikes.toLocaleString()}
					</Typography>
					<Typography variant="caption" color="text.secondary">
						Likes
					</Typography>
				</Box>
				<Box sx={{ textAlign: "center" }}>
					<Typography
						variant="h6"
						sx={{ fontWeight: 700, color: "secondary.main" }}
					>
						{stats.totalComments.toLocaleString()}
					</Typography>
					<Typography variant="caption" color="text.secondary">
						Comments
					</Typography>
				</Box>
				<Box sx={{ textAlign: "center" }}>
					<Typography variant="h6" sx={{ fontWeight: 700, color: "info.main" }}>
						{itemCount}
					</Typography>
					<Typography variant="caption" color="text.secondary">
						Posts
					</Typography>
				</Box>
			</Stack>
		</Box>

		{/* Footer */}
		<Box
			sx={{
				mt: 3,
				pt: 2,
				borderTop: (theme) => `1px solid ${alpha(theme.palette.divider, 0.3)}`,
			}}
		>
			<Typography
				variant="caption"
				sx={{ color: "text.disabled", display: "block", mb: 1 }}
			>
				© {new Date().getFullYear()} D.E.M.N — AI-Powered Social
			</Typography>
			<Stack direction="row" spacing={2}>
				{["Help", "Terms", "Privacy"].map((item) => (
					<Link
						key={item}
						href={item === "Privacy" ? "/privacy" : "/"}
						sx={{
							color: "text.disabled",
							textDecoration: "none",
							fontWeight: 500,
							fontSize: "0.7rem",
							"&:hover": { color: "primary.main" },
						}}
					>
						{item}
					</Link>
				))}
			</Stack>
		</Box>
	</Box>
));

Sidebar.displayName = "Sidebar";

// =============================================================================
// FEED HEADER (Desktop only)
// =============================================================================
const FeedHeader = memo(
	({ itemCount, creatorCount, isRefreshing, onRefresh }) => (
		<Box
			sx={{
				display: { xs: "none", sm: "flex" },
				alignItems: "center",
				justifyContent: "space-between",
				mb: 1.5,
				pb: 1,
				borderBottom: (theme) =>
					`1px solid ${alpha(theme.palette.divider, 0.5)}`,
			}}
		>
			<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
				<Box
					sx={{
						width: 32,
						height: 32,
						borderRadius: 1.5,
						background: (theme) =>
							`linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						boxShadow: (theme) =>
							`0 2px 8px ${alpha(theme.palette.primary.main, 0.25)}`,
					}}
				>
					<AutoAwesomeIcon sx={{ color: "white", fontSize: 18 }} />
				</Box>
				<Box>
					<Typography
						variant="h6"
						sx={{
							fontWeight: 700,
							fontSize: "1.1rem",
							lineHeight: 1.2,
							background: (theme) =>
								`linear-gradient(135deg, ${theme.palette.text.primary}, ${theme.palette.primary.main})`,
							backgroundClip: "text",
							WebkitBackgroundClip: "text",
							WebkitTextFillColor: "transparent",
						}}
					>
						Your Feed
					</Typography>
					<Typography
						variant="caption"
						sx={{ color: "text.secondary", fontSize: "0.7rem" }}
					>
						{itemCount} posts • {creatorCount} creators
					</Typography>
				</Box>
			</Box>

			<Tooltip title="Refresh Feed" arrow>
				<IconButton
					onClick={onRefresh}
					disabled={isRefreshing}
					size="small"
					sx={{ bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08) }}
				>
					<RefreshIcon
						sx={{
							fontSize: 20,
							animation: isRefreshing ? "spin 1s linear infinite" : "none",
							"@keyframes spin": {
								"0%": { transform: "rotate(0deg)" },
								"100%": { transform: "rotate(360deg)" },
							},
						}}
					/>
				</IconButton>
			</Tooltip>
		</Box>
	),
);

FeedHeader.displayName = "FeedHeader";

// =============================================================================
// MAIN FEED COMPONENT
// =============================================================================
const Feed = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const theme = useTheme();
	const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));
	const { showSnackbar } = useNotifications();

	// Local storage
	const [aiConsentGiven, setAiConsentGiven] = useLocalStorage(
		"ai_consent_given",
		false,
	);
	const [, setAiConsentDate] = useLocalStorage("ai_consent_date", null);

	// State
	const [showConsentModal, setShowConsentModal] = useState(false);
	const [showScrollTop, setShowScrollTop] = useState(false);
	const [isRefreshing, setIsRefreshing] = useState(false);

	// Refs for scroll optimization
	const scrollThresholdRef = useRef(false);

	// Infinite content
	const {
		contentItems: feedItems,
		isLoadingInitial,
		isFetchingNextPage,
		hasNextPage,
		error,
		status,
		refetch,
		observerTarget,
		queryClient,
	} = useInfiniteContent("feed", (page) => socialAPI.getFeed(page), {
		pageSize: 12,
	});

	// Page title
	useEffect(() => {
		document.title = "Feed";
	}, []);

	// Refetch feed data when component mounts (fixes reels not loading on remount)
	useEffect(() => {
		// Only refetch if we have cached data but it might be stale
		if (feedItems.length > 0) {
			// Use a small delay to ensure component is fully mounted
			const timer = setTimeout(() => {
				refetch();
			}, 100);
			return () => clearTimeout(timer);
		}
	}, []); // Only run on mount

	// Optimized scroll handler - only updates state when crossing threshold
	useEffect(() => {
		const handleScroll = () => {
			const shouldShow = window.scrollY > 500;
			if (shouldShow !== scrollThresholdRef.current) {
				scrollThresholdRef.current = shouldShow;
				setShowScrollTop(shouldShow);
			}
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// AI consent check
	useEffect(() => {
		if (!aiConsentGiven) setShowConsentModal(true);
	}, [aiConsentGiven]);

	// Refresh on navigation state
	useEffect(() => {
		if (location.state?.refresh) {
			refetch();
			navigate(location.pathname, { replace: true, state: {} });
		}
	}, [location.state?.refresh, refetch, navigate, location.pathname]);

	// Content processing listener
	useEffect(() => {
		const handleContentComplete = (event) => {
			const { verificationStatus, contentId, contentType } = event.detail || {};
			if (verificationStatus === "not_applicable") {
				syncPersonalContent(contentId, contentType);
			} else {
				sessionStorage.removeItem(`pending_${contentType}_${contentId}`);
			}
		};

		window.addEventListener(
			"content-processing-complete",
			handleContentComplete,
		);
		return () =>
			window.removeEventListener(
				"content-processing-complete",
				handleContentComplete,
			);
	}, []);

	// =============================================================================
	// HANDLERS
	// =============================================================================
	const scrollToTop = useCallback(() => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}, []);

	const handleRefresh = useCallback(async () => {
		setIsRefreshing(true);
		await refetch();
		setIsRefreshing(false);
		showSnackbar("Feed refreshed!", "success");
	}, [refetch, showSnackbar]);

	const handleConsentAccept = useCallback(() => {
		setAiConsentGiven(true);
		setAiConsentDate(new Date().toISOString());
		setShowConsentModal(false);
		showSnackbar(
			"Thank you! You can now enjoy all AI-powered features.",
			"success",
		);
	}, [setAiConsentGiven, setAiConsentDate, showSnackbar]);

	const handlePostUpdate = useCallback(() => {
		queryClient.invalidateQueries({ queryKey: ["feed"] });
	}, [queryClient]);

	const handleNavigateProfile = useCallback(
		(username) => {
			navigate(`/profile/${username}`);
		},
		[navigate],
	);

	// Unified cache updater
	const updateFeedCache = useCallback(
		(normalizedItem) => {
			queryClient.setQueryData(["feed"], (current) => {
				if (!current?.pages?.length) return current;

				const alreadyExists = current.pages.some((page) =>
					page.feed?.some(
						(item) =>
							item.id === normalizedItem.id &&
							item.type === normalizedItem.type,
					),
				);
				if (alreadyExists) return current;

				const firstPage = current.pages[0] || {};
				const firstFeed = firstPage.feed || [];
				const pageLimit = Math.max(firstFeed.length, 12);

				const updatedFirstFeed = [normalizedItem, ...firstFeed]
					.filter(
						(item, i, arr) =>
							arr.findIndex((e) => e.id === item.id && e.type === item.type) ===
							i,
					)
					.slice(0, pageLimit);

				return {
					...current,
					pages: [
						{ ...firstPage, feed: updatedFirstFeed },
						...current.pages.slice(1),
					],
				};
			});
		},
		[queryClient],
	);

	const syncPersonalContent = useCallback(
		async (contentId, contentType) => {
			if (!contentId || !contentType) return;

			const storageKey = `pending_${contentType}_${contentId}`;
			const storedData = sessionStorage.getItem(storageKey);

			// Try optimistic update from session storage first
			if (storedData) {
				try {
					const parsed = JSON.parse(storedData);
					updateFeedCache({
						...parsed,
						type: contentType,
						verification_status: "not_applicable",
					});
					sessionStorage.removeItem(storageKey);

					// Background sync for accuracy
					setTimeout(async () => {
						try {
							const res =
								contentType === "post"
									? await postsAPI.getPost(contentId)
									: await reelsAPI.getReel(contentId);
							const payload = res?.data?.post || res?.data?.reel;
							if (payload) {
								queryClient.setQueryData(["feed"], (current) => {
									if (!current?.pages?.length) return current;
									return {
										...current,
										pages: current.pages.map((page) => ({
											...page,
											feed: page.feed?.map((item) =>
												item.id === contentId && item.type === contentType
													? { ...payload, type: contentType }
													: item,
											),
										})),
									};
								});
							}
						} catch (err) {
							console.error("[Feed] Background sync failed:", err);
						}
					}, 100);
					return;
				} catch (e) {
					sessionStorage.removeItem(storageKey);
				}
			}

			// Fallback: fetch from API
			try {
				const res =
					contentType === "post"
						? await postsAPI.getPost(contentId)
						: await reelsAPI.getReel(contentId);
				const payload = res?.data?.post || res?.data?.reel;
				if (payload) updateFeedCache({ ...payload, type: contentType });
			} catch (err) {
				console.error("[Feed] Sync failed:", err);
				queryClient.refetchQueries({ queryKey: ["feed"], type: "active" });
			}
		},
		[updateFeedCache, queryClient],
	);

	// =============================================================================
	// MEMOIZED DATA (only computed when needed)
	// =============================================================================
	const sidebarProfiles = useMemo(() => {
		if (!isDesktop) return []; // Skip computation on mobile
		const seen = new Set();
		const profiles = [];
		for (const item of feedItems) {
			const username = item.author?.username;
			if (!username || seen.has(username)) continue;
			seen.add(username);
			profiles.push({
				username,
				name: item.author?.full_name || username,
				avatar: item.author?.profile_picture,
				isVerified: item.author?.is_verified || false,
			});
			if (profiles.length >= 5) break;
		}
		return profiles;
	}, [feedItems, isDesktop]);

	const feedStats = useMemo(() => {
		if (!isDesktop)
			return { totalLikes: 0, totalComments: 0, uniqueAuthors: 0 }; // Skip on mobile
		return {
			totalLikes: feedItems.reduce(
				(acc, item) => acc + (item.like_count || 0),
				0,
			),
			totalComments: feedItems.reduce(
				(acc, item) => acc + (item.comment_count || 0),
				0,
			),
			uniqueAuthors: new Set(feedItems.map((item) => item.author?.username))
				.size,
		};
	}, [feedItems, isDesktop]);

	// =============================================================================
	// RENDER
	// =============================================================================
	if (isLoadingInitial) return <SkeletonFeed />;

	if (status === "error") {
		return (
			<Box sx={{ p: { xs: 2, md: 3 } }}>
				<EmptyState
					icon={<ExploreIcon sx={{ fontSize: 48 }} />}
					title="Oops! Something went wrong"
					description={error?.response?.data?.error || "Failed to load feed"}
					actionLabel="Try Again"
					onAction={refetch}
				/>
			</Box>
		);
	}

	if (feedItems.length === 0) {
		return (
			<Box sx={{ p: { xs: 2, md: 3 } }}>
				<EmptyState
					icon={<ExploreIcon sx={{ fontSize: 48 }} />}
					title="Your Feed is Empty"
					description="Start exploring and following other users to see their content here."
					actionLabel="Explore Users"
					actionLink="/explore"
				/>
			</Box>
		);
	}

	return (
		<>
			<AIConsentModal
				isOpen={showConsentModal}
				onAccept={handleConsentAccept}
			/>

			{/* Background gradient */}
			<Box
				sx={{
					position: "fixed",
					inset: 0,
					background: (theme) =>
						theme.palette.mode === "dark"
							? `radial-gradient(ellipse at 20% 0%, ${alpha(theme.palette.primary.main, 0.08)} 0%, transparent 50%)`
							: `radial-gradient(ellipse at 20% 0%, ${alpha(theme.palette.primary.main, 0.04)} 0%, transparent 50%)`,
					pointerEvents: "none",
					zIndex: 0,
				}}
			/>

			<Box
				sx={{
					width: "100%",
					p: { xs: 0, sm: 1, md: 1.5 },
					position: "relative",
					zIndex: 1,
				}}
			>
				<Box
					sx={{
						width: "100%",
						maxWidth: 1100,
						mx: "auto",
						display: { xs: "flex", lg: "grid" },
						flexDirection: "column",
						gridTemplateColumns: { lg: "minmax(0, 470px) 300px" },
						gap: { xs: 0, sm: 2, lg: 4 },
						alignItems: "start",
						justifyContent: "center",
					}}
				>
					{/* Main Feed */}
					<Box
						component="section"
						sx={{
							width: "100%",
							maxWidth: { xs: "100%", sm: 470 },
							mx: "auto",
						}}
					>
						<FeedHeader
							itemCount={feedItems.length}
							creatorCount={feedStats.uniqueAuthors}
							isRefreshing={isRefreshing}
							onRefresh={handleRefresh}
						/>

						{/* Feed Items */}
						<Box
							sx={{
								display: "flex",
								flexDirection: "column",
								gap: { xs: 0, sm: 1.5 },
							}}
						>
							{feedItems.map((item, index) => (
								<PostCard
									key={`${item.type}-${item.id}`}
									item={item}
									type={item.type}
									onUpdate={handlePostUpdate}
									priority={index < 2}
								/>
							))}
						</Box>

						{/* Infinite scroll loader */}
						{hasNextPage && (
							<Box ref={observerTarget} sx={{ py: 4, textAlign: "center" }}>
								{isFetchingNextPage && (
									<Box
										sx={{
											display: "flex",
											flexDirection: "column",
											alignItems: "center",
											gap: 2,
										}}
									>
										<Box
											sx={{
												width: 48,
												height: 48,
												borderRadius: "50%",
												background: (theme) =>
													`linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
												animation: "pulse 1.5s ease-in-out infinite",
												"@keyframes pulse": {
													"0%, 100%": { transform: "scale(1)", opacity: 1 },
													"50%": { transform: "scale(1.1)", opacity: 0.8 },
												},
											}}
										>
											<AutoAwesomeIcon sx={{ color: "white", fontSize: 24 }} />
										</Box>
										<Typography variant="body2" color="text.secondary">
											Loading more content...
										</Typography>
									</Box>
								)}
							</Box>
						)}

						{/* End of feed */}
						{!hasNextPage && feedItems.length > 0 && (
							<Box
								sx={{
									textAlign: "center",
									py: 4,
									mt: 2,
									borderTop: (theme) =>
										`1px dashed ${alpha(theme.palette.divider, 0.5)}`,
								}}
							>
								<Box
									sx={{
										width: 56,
										height: 56,
										borderRadius: "50%",
										bgcolor: (theme) => alpha(theme.palette.success.main, 0.1),
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										mx: "auto",
										mb: 2,
									}}
								>
									<VerifiedIcon sx={{ color: "success.main", fontSize: 28 }} />
								</Box>
								<Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
									You're all caught up!
								</Typography>
								<Typography
									variant="body2"
									color="text.secondary"
									sx={{ mb: 2 }}
								>
									You've seen all posts from the people you follow.
								</Typography>
								<Button
									component={RouterLink}
									to="/explore"
									variant="outlined"
									size="small"
									startIcon={<ExploreIcon />}
									sx={{ borderRadius: 2, textTransform: "none" }}
								>
									Discover New Content
								</Button>
							</Box>
						)}
					</Box>

					{/* Sidebar - Desktop only */}
					{isDesktop && (
						<Sidebar
							profiles={sidebarProfiles}
							stats={feedStats}
							itemCount={feedItems.length}
							onNavigate={handleNavigateProfile}
						/>
					)}
				</Box>
			</Box>

			{/* Scroll to top FAB */}
			<Box
				sx={{
					position: "fixed",
					bottom: { xs: 84, sm: 92, md: 32 },
					right: { xs: 12, sm: 16, lg: 32 },
					zIndex: 1200,
				}}
			>
				<Zoom in={showScrollTop}>
					<Fab
						size="small"
						onClick={scrollToTop}
						sx={{
							bgcolor: "background.paper",
							color: "text.primary",
							boxShadow: (theme) =>
								`0 4px 14px ${alpha(theme.palette.common.black, 0.15)}`,
							width: 56,
							height: 56,
							"&:hover": {
								bgcolor: "background.paper",
								transform: "translateY(-2px)",
							},
						}}
					>
						<KeyboardArrowUpIcon />
					</Fab>
				</Zoom>
			</Box>
		</>
	);
};

export default memo(Feed);
