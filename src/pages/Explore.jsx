import {
	Clear as ClearIcon,
	Comment as CommentIcon,
	Explore as ExploreIcon,
	Favorite as FavoriteIcon,
	GridView as GridIcon,
	Person as PersonIcon,
	PlayArrow as PlayIcon,
	Search as SearchIcon,
	VerifiedUser as VerifiedIcon,
} from "@mui/icons-material";
import {
	Avatar,
	alpha,
	Box,
	Button,
	Chip,
	CircularProgress,
	IconButton,
	InputAdornment,
	Stack,
	Tab,
	Tabs,
	TextField,
	Typography,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { EmptyState, SkeletonExplore } from "../components/feedback";
import PostModal from "../components/PostCard/PostModal";
import { useInfiniteContent } from "../hooks/useInfiniteContent";
import { BACKEND_URL, socialAPI, usersAPI } from "../services/api";

// =============================================================================
// GRID ITEM COMPONENT (Memoized for performance)
// =============================================================================
const GridItem = memo(({ item, onSelect, hasError, onError }) => {
	const isReel = item.type === "reel";
	const hasThumbnail = isReel && item.thumbnail_url;
	const hasVideoOnly = isReel && !item.thumbnail_url && item.video_url;
	const imageUrl = isReel ? item.thumbnail_url : item.image_url;

	return (
		<Box
			onClick={() => onSelect(item)}
			sx={{
				position: "relative",
				aspectRatio: "1 / 1",
				width: "100%",
				cursor: "pointer",
				overflow: "hidden",
				bgcolor: (theme) => alpha(theme.palette.grey[900], 0.1),
				"&:hover .grid-overlay": { opacity: 1 },
				"&:hover .grid-media": { transform: "scale(1.03)" },
			}}
		>
			{/* Case 1: Post or Reel with thumbnail - use img */}
			{!hasError && imageUrl && (
				<Box
					component="img"
					className="grid-media"
					src={`${BACKEND_URL}${imageUrl}`}
					alt=""
					loading="lazy"
					onError={onError}
					sx={{
						position: "absolute",
						inset: 0,
						width: "100%",
						height: "100%",
						objectFit: "cover",
						transition: "transform 0.2s ease-out",
					}}
				/>
			)}

			{/* Case 2: Reel without thumbnail - use paused video (shows first frame) */}
			{!hasError && hasVideoOnly && (
				<Box
					component="video"
					className="grid-media"
					src={`${BACKEND_URL}${item.video_url}`}
					muted
					playsInline
					preload="metadata"
					onError={onError}
					sx={{
						position: "absolute",
						inset: 0,
						width: "100%",
						height: "100%",
						objectFit: "cover",
						transition: "transform 0.2s ease-out",
						pointerEvents: "none", // Prevent video controls
					}}
				/>
			)}

			{/* Fallback for errors or missing media */}
			{(hasError || (!imageUrl && !hasVideoOnly)) && (
				<Box
					sx={{
						position: "absolute",
						inset: 0,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
					}}
				>
					<GridIcon sx={{ fontSize: 28, color: "text.disabled" }} />
				</Box>
			)}

			{/* Reel indicator */}
			{isReel && !hasError && (imageUrl || hasVideoOnly) && (
				<Box
					sx={{
						position: "absolute",
						top: 8,
						right: 8,
						width: 28,
						height: 28,
						borderRadius: "50%",
						bgcolor: "rgba(0,0,0,0.6)",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
					}}
				>
					<PlayIcon sx={{ fontSize: 16, color: "white" }} />
				</Box>
			)}

			{/* Hover overlay with stats */}
			<Box
				className="grid-overlay"
				sx={{
					position: "absolute",
					inset: 0,
					bgcolor: "rgba(0,0,0,0.4)",
					opacity: 0,
					transition: "opacity 0.15s ease-out",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: 2.5,
					"@media (hover: none)": {
						"&:active": { opacity: 1 },
					},
				}}
			>
				<Stack direction="row" spacing={0.5} alignItems="center">
					<FavoriteIcon sx={{ color: "white", fontSize: 18 }} />
					<Typography variant="body2" sx={{ color: "white", fontWeight: 600 }}>
						{item.likes_count || 0}
					</Typography>
				</Stack>
				<Stack direction="row" spacing={0.5} alignItems="center">
					<CommentIcon sx={{ color: "white", fontSize: 18 }} />
					<Typography variant="body2" sx={{ color: "white", fontWeight: 600 }}>
						{item.comments_count || 0}
					</Typography>
				</Stack>
			</Box>
		</Box>
	);
});

GridItem.displayName = "GridItem";

// =============================================================================
// USER RESULT ITEM (Memoized)
// =============================================================================
const UserResultItem = memo(({ user, onNavigate }) => (
	<Box
		onClick={() => onNavigate(user.username)}
		sx={{
			display: "flex",
			alignItems: "center",
			gap: { xs: 1.5, sm: 2 },
			p: { xs: 1.5, sm: 2 },
			borderRadius: 2,
			bgcolor: (theme) => alpha(theme.palette.background.paper, 0.6),
			border: (theme) => `1px solid ${alpha(theme.palette.divider, 0.08)}`,
			cursor: "pointer",
			transition: "all 0.15s ease",
			"&:hover": {
				bgcolor: "background.paper",
				transform: "translateX(4px)",
			},
			"&:active": { transform: "scale(0.98)" },
		}}
	>
		<Avatar
			src={user.profile_picture}
			alt={user.username}
			sx={{
				width: { xs: 48, sm: 52 },
				height: { xs: 48, sm: 52 },
				border: (theme) =>
					`2px solid ${alpha(theme.palette.primary.main, 0.15)}`,
			}}
		>
			{user.username?.charAt(0).toUpperCase()}
		</Avatar>

		<Box sx={{ flex: 1, minWidth: 0 }}>
			<Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
				<Typography
					variant="body1"
					sx={{
						fontWeight: 600,
						overflow: "hidden",
						textOverflow: "ellipsis",
						whiteSpace: "nowrap",
					}}
				>
					@{user.username}
				</Typography>
				{user.is_verified && (
					<VerifiedIcon sx={{ fontSize: 14, color: "primary.main" }} />
				)}
			</Box>
			<Typography
				variant="body2"
				color="text.secondary"
				sx={{
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap",
				}}
			>
				{user.full_name || "D.E.M.N User"}
			</Typography>
			<Typography variant="caption" color="text.disabled">
				{user.followers_count || 0} followers
			</Typography>
		</Box>

		<Button
			component={RouterLink}
			to={`/profile/${user.username}`}
			variant="contained"
			size="small"
			onClick={(e) => e.stopPropagation()}
			sx={{
				minWidth: 64,
				fontSize: "0.75rem",
				fontWeight: 600,
				borderRadius: 2,
				textTransform: "none",
				px: 1.5,
			}}
		>
			View
		</Button>
	</Box>
));

UserResultItem.displayName = "UserResultItem";

// =============================================================================
// MAIN EXPLORE COMPONENT
// =============================================================================
const Explore = () => {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

	// State
	const [searchQuery, setSearchQuery] = useState("");
	const [activeTab, setActiveTab] = useState(0);
	const [userSearchResults, setUserSearchResults] = useState([]);
	const [isSearchingUsers, setIsSearchingUsers] = useState(false);
	const [userSearchError, setUserSearchError] = useState(null);
	const [selectedPost, setSelectedPost] = useState(null);
	const [imageErrors, setImageErrors] = useState(new Set());

	// Infinite content for explore grid
	const {
		contentItems: exploreItems,
		isLoadingInitial,
		isFetchingNextPage,
		hasNextPage,
		error,
		status,
		refetch,
		observerTarget,
	} = useInfiniteContent("explore", (page) => socialAPI.getExplore(page), {
		pageSize: 15, // Multiple of 3 for clean grid
		enabled: true,
		staleTime: 60000,
		cacheTime: 300000,
	});

	// Page title
	useEffect(() => {
		document.title = "Explore";
	}, []);

	// User search with debounce
	useEffect(() => {
		if (activeTab !== 1 || !searchQuery.trim()) {
			setUserSearchResults([]);
			return;
		}

		setIsSearchingUsers(true);
		setUserSearchError(null);

		const timer = setTimeout(async () => {
			try {
				const res = await usersAPI.searchUsers(searchQuery.trim());
				setUserSearchResults(res.data.users || []);
			} catch (err) {
				setUserSearchError("Failed to search users");
				setUserSearchResults([]);
			} finally {
				setIsSearchingUsers(false);
			}
		}, 300);

		return () => clearTimeout(timer);
	}, [searchQuery, activeTab]);

	// Content processing listener
	useEffect(() => {
		const handler = (e) => {
			if (e.detail?.verificationStatus === "not_applicable") {
				queryClient.invalidateQueries({ queryKey: ["explore"] });
			}
		};
		window.addEventListener("content-processing-complete", handler);
		return () =>
			window.removeEventListener("content-processing-complete", handler);
	}, [queryClient]);

	// Filter content - remove items without valid media, then apply search
	const filteredContent = useMemo(() => {
		let content = exploreItems.filter((item) => {
			if (item.type === "post") return !!item.image_url;
			if (item.type === "reel") return !!(item.thumbnail_url || item.video_url);
			return false;
		});

		if (activeTab === 0 && searchQuery.trim()) {
			const q = searchQuery.toLowerCase();
			content = content.filter((item) => {
				const username = item.author?.username?.toLowerCase() || "";
				const fullName = item.author?.full_name?.toLowerCase() || "";
				const caption = item.caption?.toLowerCase() || "";
				return (
					username.includes(q) || fullName.includes(q) || caption.includes(q)
				);
			});
		}

		return content;
	}, [exploreItems, searchQuery, activeTab]);

	// Callbacks
	const handleSearchChange = useCallback((e) => {
		if (e.target.value.length <= 100) setSearchQuery(e.target.value);
	}, []);

	const clearSearch = useCallback(() => {
		setSearchQuery("");
		setUserSearchResults([]);
	}, []);

	const handleTabChange = useCallback((_, val) => setActiveTab(val), []);

	const handleSelectPost = useCallback((item) => setSelectedPost(item), []);

	const handleCloseModal = useCallback(() => setSelectedPost(null), []);

	const handleImageError = useCallback((itemKey) => {
		setImageErrors((prev) => new Set([...prev, itemKey]));
	}, []);

	const handleNavigateUser = useCallback(
		(username) => {
			navigate(`/profile/${username}`);
		},
		[navigate],
	);

	// Loading state
	if (isLoadingInitial && activeTab === 0) return <SkeletonExplore />;

	// Error state
	if (status === "error" && activeTab === 0) {
		return (
			<Box sx={{ p: 3 }}>
				<EmptyState
					icon={<ExploreIcon sx={{ fontSize: 48 }} />}
					title="Couldn't Load Content"
					description={error?.response?.data?.error || "Failed to load content"}
					actionLabel="Try Again"
					onAction={refetch}
				/>
			</Box>
		);
	}

	return (
		<Box sx={{ width: "100%", minHeight: "100vh", pb: { xs: 10, sm: 4 } }}>
			{/* Header */}
			<Box
				sx={{
					pt: { xs: 2, sm: 3 },
					px: { xs: 2, sm: 3 },
					pb: { xs: 1, sm: 2 },
				}}
			>
				{/* Title - desktop only */}
				<Box
					sx={{
						display: { xs: "none", sm: "flex" },
						alignItems: "center",
						gap: 1.5,
						mb: 2,
					}}
				>
					<Box
						sx={{
							width: 36,
							height: 36,
							borderRadius: 2,
							background: (t) =>
								`linear-gradient(135deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<ExploreIcon sx={{ color: "white", fontSize: 20 }} />
					</Box>
					<Typography variant="h5" sx={{ fontWeight: 700 }}>
						Explore
					</Typography>
				</Box>

				{/* Search */}
				<Box sx={{ maxWidth: 600, mx: "auto", mb: 1.5 }}>
					<TextField
						fullWidth
						value={searchQuery}
						onChange={handleSearchChange}
						placeholder={
							activeTab === 0 ? "Search posts..." : "Search users..."
						}
						size={isMobile ? "small" : "medium"}
						inputProps={{ maxLength: 100 }}
						InputProps={{
							startAdornment: (
								<InputAdornment position="start">
									<SearchIcon
										sx={{
											color: "text.disabled",
											fontSize: { xs: 18, sm: 20 },
										}}
									/>
								</InputAdornment>
							),
							endAdornment: searchQuery && (
								<InputAdornment position="end">
									<IconButton
										onClick={clearSearch}
										size="small"
										sx={{ color: "text.disabled" }}
									>
										<ClearIcon fontSize="small" />
									</IconButton>
								</InputAdornment>
							),
						}}
						sx={{
							"& .MuiOutlinedInput-root": {
								borderRadius: "9999px",
								bgcolor: (t) => alpha(t.palette.background.paper, 0.8),
							},
						}}
					/>
				</Box>

				{/* Tabs */}
				<Tabs
					value={activeTab}
					onChange={handleTabChange}
					centered
					sx={{
						minHeight: { xs: 40, sm: 48 },
						"& .MuiTab-root": {
							minHeight: { xs: 40, sm: 48 },
							fontSize: { xs: "0.8rem", sm: "0.875rem" },
							fontWeight: 600,
							textTransform: "none",
						},
					}}
				>
					<Tab
						icon={<GridIcon sx={{ fontSize: 18 }} />}
						iconPosition="start"
						label="Content"
					/>
					<Tab
						icon={<PersonIcon sx={{ fontSize: 18 }} />}
						iconPosition="start"
						label="Users"
					/>
				</Tabs>
			</Box>

			{/* Content Tab */}
			{activeTab === 0 && (
				<Box sx={{ px: { xs: 0, sm: 2, md: 3 } }}>
					{searchQuery && (
						<Typography
							variant="body2"
							sx={{ textAlign: "center", color: "text.secondary", mb: 1.5 }}
						>
							Found <strong>{filteredContent.length}</strong> result
							{filteredContent.length !== 1 ? "s" : ""}
						</Typography>
					)}

					{searchQuery && filteredContent.length === 0 ? (
						<EmptyState
							icon={<SearchIcon sx={{ fontSize: 48 }} />}
							title="No Results"
							description={`No content for "${searchQuery}"`}
							actionLabel="Clear"
							onAction={clearSearch}
						/>
					) : exploreItems.length === 0 ? (
						<EmptyState
							icon={<ExploreIcon sx={{ fontSize: 48 }} />}
							title="No Content"
							description="Check back later"
							actionLabel="Refresh"
							onAction={refetch}
						/>
					) : (
						<>
							{/* Instagram-style 3-column grid */}
							<Box
								sx={{
									display: "grid",
									gridTemplateColumns: "repeat(3, 1fr)",
									gap: { xs: "1px", sm: "2px", md: "3px" },
									maxWidth: 935, // Instagram's max width
									mx: "auto",
								}}
							>
								{filteredContent.map((item) => {
									const key = `${item.type}-${item.id}`;
									return (
										<GridItem
											key={key}
											item={item}
											onSelect={handleSelectPost}
											hasError={imageErrors.has(key)}
											onError={() => handleImageError(key)}
										/>
									);
								})}
							</Box>

							{/* Infinite scroll trigger */}
							{!searchQuery && hasNextPage && (
								<Box ref={observerTarget} sx={{ py: 4, textAlign: "center" }}>
									{isFetchingNextPage && <CircularProgress size={28} />}
								</Box>
							)}
						</>
					)}
				</Box>
			)}

			{/* Users Tab */}
			{activeTab === 1 && (
				<Box sx={{ maxWidth: 600, mx: "auto", px: 2 }}>
					{!searchQuery ? (
						<Box sx={{ textAlign: "center", py: 6 }}>
							<Box
								sx={{
									width: 72,
									height: 72,
									borderRadius: "50%",
									bgcolor: (t) => alpha(t.palette.primary.main, 0.1),
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									mx: "auto",
									mb: 2,
								}}
							>
								<PersonIcon sx={{ fontSize: 36, color: "primary.main" }} />
							</Box>
							<Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
								Find People
							</Typography>
							<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
								Search by username or name
							</Typography>
							<Stack
								direction="row"
								spacing={1}
								justifyContent="center"
								flexWrap="wrap"
								useFlexGap
							>
								{["photographers", "artists", "creators"].map((term) => (
									<Chip
										key={term}
										label={term}
										variant="outlined"
										size="small"
										onClick={() => setSearchQuery(term)}
										sx={{ cursor: "pointer" }}
									/>
								))}
							</Stack>
						</Box>
					) : isSearchingUsers ? (
						<Box sx={{ textAlign: "center", py: 6 }}>
							<CircularProgress size={36} />
						</Box>
					) : userSearchError ? (
						<EmptyState
							title="Search Failed"
							description={userSearchError}
							actionLabel="Retry"
							onAction={() => {}}
						/>
					) : userSearchResults.length === 0 ? (
						<Box sx={{ textAlign: "center", py: 6 }}>
							<Typography variant="body1" sx={{ fontWeight: 600 }}>
								No users found
							</Typography>
							<Typography variant="body2" color="text.secondary">
								Try a different term
							</Typography>
						</Box>
					) : (
						<Stack spacing={1}>
							<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
								Found <strong>{userSearchResults.length}</strong> user
								{userSearchResults.length !== 1 ? "s" : ""}
							</Typography>
							{userSearchResults.map((user) => (
								<UserResultItem
									key={user.id}
									user={user}
									onNavigate={handleNavigateUser}
								/>
							))}
						</Stack>
					)}
				</Box>
			)}

			{/* Modal */}
			{selectedPost && (
				<PostModal
					isOpen
					onClose={handleCloseModal}
					item={selectedPost}
					isPost={selectedPost.type === "post"}
				/>
			)}
		</Box>
	);
};

export default Explore;
