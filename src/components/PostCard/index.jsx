import {
	BookmarkBorder as BookmarkBorderIcon,
	CheckCircle as CheckCircleIcon,
	Comment as CommentIcon,
	FavoriteBorder as FavoriteBorderIcon,
	Favorite as FavoriteIcon,
	Fullscreen as FullscreenIcon,
	Info as InfoIcon,
	MoreVert as MoreVertIcon,
	Share as ShareIcon,
	Warning as WarningIcon,
} from "@mui/icons-material";
import {
	Avatar,
	alpha,
	Box,
	Button,
	Card,
	Chip,
	IconButton,
	keyframes,
	Link,
	Stack,
	styled,
	Typography,
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import PropTypes from "prop-types";
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";
import { BACKEND_URL, postsAPI, reelsAPI } from "../../services/api";
import { MediaErrorFallback, MediaSkeleton } from "../feedback/Skeleton";
import CommentsModal from "./CommentsModal";
import DeleteConfirmModal from "./DeleteConfirmModal";
import FactCheckModal from "./FactCheckModal";
import PostModal from "./PostModal";
import PostOptionsModal from "./PostOptionsModal";

// ==================== ANIMATIONS ====================
const heartBeat = keyframes`
  0%, 100% { transform: scale(1); }
  10% { transform: scale(0.9); }
  30% { transform: scale(1.3); }
  50% { transform: scale(1.2); }
  70% { transform: scale(1.25); }
  90% { transform: scale(1.15); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const heartPop = keyframes`
  0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
  15% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
  30% { transform: translate(-50%, -50%) scale(0.95); opacity: 1; }
  45% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
  80% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
  100% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
`;

// ==================== STYLED COMPONENTS ====================
const StyledPostCard = styled(Card, {
	shouldForwardProp: (prop) => prop !== "clickable",
})(({ theme, clickable }) => ({
	background: theme.palette.background.paper,
	overflow: "hidden",
	display: "flex",
	flexDirection: "column",
	height: "100%",
	position: "relative",
	cursor: clickable ? "pointer" : "default",
	// Mobile: Edge-to-edge (Instagram-like)
	borderRadius: 0,
	margin: 0,
	border: "none",
	borderTop: `1px solid ${theme.palette.divider}`,
	// Tablet+: Card appearance
	[theme.breakpoints.up("sm")]: {
		borderRadius: theme.spacing(1.25),
		marginBottom: theme.spacing(1.25),
		border: `1px solid ${theme.palette.divider}`,
	},
	// Hover only on non-touch devices
	"@media (hover: hover) and (pointer: fine)": {
		transition: "box-shadow 0.2s ease, transform 0.2s ease",
		"&:hover": {
			boxShadow: clickable ? theme.shadows[8] : theme.shadows[2],
			[theme.breakpoints.up("sm")]: {
				transform: clickable ? "translateY(-2px)" : "none",
			},
		},
	},
}));

const StyledHeader = styled(Box)(({ theme }) => ({
	padding: theme.spacing(1, 1.5),
	display: "flex",
	alignItems: "center",
	justifyContent: "space-between",
	gap: theme.spacing(1),
	flexShrink: 0,
}));

const StyledMediaContainer = styled(Box)({
	position: "relative",
	width: "100%",
	background: "transparent",
	flexShrink: 0,
	overflow: "hidden",
});

const StyledMediaWrapper = styled(Box, {
	shouldForwardProp: (prop) => prop !== "viewMode",
})(({ viewMode }) => ({
	position: "relative",
	width: "100%",
	aspectRatio: viewMode === "grid" ? "1 / 1" : "4 / 5",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	background: "inherit",
	overflow: "hidden",
	minHeight: 0,
	"& > img, & > video": {
		width: "100%",
		height: "100%",
		objectFit: viewMode === "grid" ? "cover" : "contain",
	},
}));

const HeartOverlay = styled(Box)({
	position: "absolute",
	top: "50%",
	left: "50%",
	transform: "translate(-50%, -50%)",
	zIndex: 10,
	pointerEvents: "none",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	filter: "drop-shadow(0 0 10px rgba(0,0,0,0.3))",
	animation: `${heartPop} 1s cubic-bezier(0.4, 0, 0.2, 1) forwards`,
});

const StyledMaximizeButton = styled(IconButton)(({ theme }) => ({
	position: "absolute",
	bottom: theme.spacing(1.5),
	right: theme.spacing(1.5),
	background: "transparent",
	color: theme.palette.mode === "dark" ? "rgba(255,255,255,0.95)" : "rgba(0,0,0,0.85)",
	zIndex: 2,
	width: 36,
	height: 36,
	padding: theme.spacing(0.75),
	transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
	"&:hover": {
		background: "transparent",
		transform: "scale(1.1) translateY(-2px)",
	},
	"& svg": {
		filter: theme.palette.mode === "dark"
			? "drop-shadow(0 2px 4px rgba(0,0,0,0.6))"
			: "drop-shadow(0 2px 4px rgba(255,255,255,0.8))",
	},
	[theme.breakpoints.down("sm")]: {
		width: 32,
		height: 32,
		bottom: theme.spacing(1),
		right: theme.spacing(1),
	},
}));

const StyledActions = styled(Box)(({ theme }) => ({
	padding: theme.spacing(0.5, 1),
	display: "flex",
	justifyContent: "space-between",
	alignItems: "center",
	gap: theme.spacing(0.5),
	[theme.breakpoints.up("sm")]: {
		padding: theme.spacing(0.75, 1.5),
		gap: theme.spacing(1),
	},
}));

const StyledActionButton = styled(IconButton, {
	shouldForwardProp: (prop) => !["liked", "factcheck"].includes(prop),
})(({ theme, liked, factcheck }) => ({
	width: 44,
	height: 44,
	padding: theme.spacing(1.25),
	color: liked ? theme.palette.error.main : theme.palette.text.primary,
	transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
	position: "relative",
	overflow: "hidden",
	[theme.breakpoints.up("sm")]: {
		width: 40,
		height: 40,
		padding: theme.spacing(1),
	},
	...(liked && {
		animation: `${heartBeat} 0.6s cubic-bezier(0.4, 0, 0.2, 1)`,
		"& svg": { filter: `drop-shadow(0 0 4px ${theme.palette.error.main})` },
	}),
	...(factcheck && {
		color: theme.palette.warning.main,
		"&::before": {
			content: '""',
			position: "absolute",
			inset: -2,
			borderRadius: "50%",
			padding: "2px",
			background: `linear-gradient(135deg, ${theme.palette.warning.main}, ${theme.palette.warning.light})`,
			WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
			WebkitMaskComposite: "xor",
			maskComposite: "exclude",
			opacity: 0,
			transition: "opacity 0.3s ease",
		},
		"&:hover:not(:disabled)": {
			background: alpha(theme.palette.warning.main, 0.1),
			transform: "scale(1.1)",
			"&::before": {
				opacity: 0.6,
				animation: `${rotate} 3s linear infinite`,
			},
		},
	}),
	"&:hover:not(:disabled)": {
		background: theme.palette.action.hover,
		transform: "scale(1.1)",
	},
	"&:active:not(:disabled)": { transform: "scale(0.85)" },
	"&:disabled": { opacity: 0.4, cursor: "not-allowed", filter: "grayscale(1)" },
}));

// ==================== HELPERS ====================

// Unified cache updater - eliminates 4x duplicate code
const updateQueryCache = (queryClient, queryKey, dataKey, contentId, type, updates) => {
	queryClient.setQueryData([queryKey], (oldData) => {
		if (!oldData?.pages) return oldData;
		let hasChanges = false;
		const newPages = oldData.pages.map((page) => {
			const items = page[dataKey];
			if (!items) return page;
			const newItems = items.map((item) => {
				if (item.id === contentId && item.type === type) {
					hasChanges = true;
					return { ...item, ...updates };
				}
				return item;
			});
			return hasChanges ? { ...page, [dataKey]: newItems } : page;
		});
		return hasChanges ? { ...oldData, pages: newPages } : oldData;
	});
};

const removeFromQueryCache = (queryClient, queryKey, dataKey, contentId, itemType) => {
	queryClient.setQueryData([queryKey], (oldData) => {
		if (!oldData?.pages) return oldData;
		return {
			...oldData,
			pages: oldData.pages.map((page) => ({
				...page,
				[dataKey]: (page[dataKey] || []).filter(
					(item) => !(item.id === contentId && item.type === itemType)
				),
			})),
		};
	});
};

// Helper to update profile cache (infinite query structure)
const updateProfileCache = (queryClient, queryKeyArray, dataKey, contentId, updates) => {
	queryClient.setQueryData(queryKeyArray, (oldData) => {
		if (!oldData?.pages) return oldData;
		let hasChanges = false;
		const newPages = oldData.pages.map((page) => {
			const items = page[dataKey];
			if (!items) return page;
			const newItems = items.map((item) => {
				if (item.id === contentId) {
					hasChanges = true;
					return { ...item, ...updates };
				}
				return item;
			});
			return hasChanges ? { ...page, [dataKey]: newItems } : page;
		});
		return hasChanges ? { ...oldData, pages: newPages } : oldData;
	});
};

// Verification badge renderer (memoizable)
const getVerificationBadge = (status) => {
	const badges = {
		verified: { text: "Verified", color: "success", icon: <CheckCircleIcon sx={{ fontSize: 12 }} /> },
		disputed: { text: "Disputed", color: "error", icon: <WarningIcon sx={{ fontSize: 12 }} /> },
		unverified: { text: "Unverified", color: "default", icon: "?" },
		pending: { text: "Pending", color: "default", icon: "⏳" },
	};

	if (!status || status === "not_applicable" || status === "no_claims") return null;

	const badge = badges[status] || badges.unverified;
	return (
		<Chip
			label={badge.text}
			size="small"
			icon={typeof badge.icon === "string" ? undefined : badge.icon}
			color={badge.color}
			sx={{
				height: 20,
				fontSize: "0.65rem",
				fontWeight: 600,
				textTransform: "capitalize",
				letterSpacing: "0.3px",
				"& .MuiChip-icon": { fontSize: 12, marginLeft: 0.5 },
			}}
		/>
	);
};

// ==================== COMPONENT ====================
const PostCard = ({ item, type, onUpdate, onClick, priority = false, viewMode = "feed" }) => {
	const navigate = useNavigate();
	const { user } = useAuth();
	const { showSnackbar } = useNotifications();
	const queryClient = useQueryClient();

	// Modal states
	const [showFactCheckModal, setShowFactCheckModal] = useState(false);
	const [showPostModal, setShowPostModal] = useState(false);
	const [showOptionsModal, setShowOptionsModal] = useState(false);
	const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
	const [showCommentsModal, setShowCommentsModal] = useState(false);

	// Action states
	const [isLiking, setIsLiking] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);

	// Media states
	const [imageLoaded, setImageLoaded] = useState(false);
	const [imageError, setImageError] = useState(false);
	const [videoLoaded, setVideoLoaded] = useState(false);
	const [videoError, setVideoError] = useState(false);
	const [showHeartAnimation, setShowHeartAnimation] = useState(false);

	// Optimistic UI for likes
	const [localLiked, setLocalLiked] = useState(item.is_liked);
	const [localLikesCount, setLocalLikesCount] = useState(item.likes_count);

	// Refs
	const lastTapRef = useRef(0);
	const heartTimeoutRef = useRef(null);
	const videoRef = useRef(null);

	// Derived values
	const isPost = type === "post";
	const contentId = item.id;
	const isOwnPost = user && item.author && user.id === item.author.id;
	const isClickable = !!onClick;
	const factCheck = item.fact_check;

	// Reset media loading states when item changes (fixes remount issue)
	useEffect(() => {
		setImageLoaded(false);
		setImageError(false);
		setVideoLoaded(false);
		setVideoError(false);
	}, [item.id, item.type]);

	// Check if video is already loaded when component mounts (fixes remount issue)
	useEffect(() => {
		if (!isPost && item.video_url && videoRef.current) {
			const video = videoRef.current;
			// Check if video is already loaded (readyState >= 2 means enough data loaded)
			if (video.readyState >= 2) {
				setVideoLoaded(true);
			} else {
				// Listen for loadeddata event
				const handleLoadedData = () => setVideoLoaded(true);
				const handleError = () => setVideoError(true);
				video.addEventListener("loadeddata", handleLoadedData);
				video.addEventListener("error", handleError);
				// Try to load video
				video.load();
				return () => {
					video.removeEventListener("loadeddata", handleLoadedData);
					video.removeEventListener("error", handleError);
				};
			}
		}
	}, [isPost, item.video_url, item.id]);

	// Memoized verification badge
	const verificationBadge = useMemo(
		() => getVerificationBadge(item.verification_status),
		[item.verification_status]
	);

	// Sync local state with prop changes
	React.useEffect(() => {
		setLocalLikesCount(item.likes_count);
	}, [item.likes_count]);

	React.useEffect(() => {
		setLocalLiked(item.is_liked);
	}, [item.is_liked]);

	// Cleanup heart animation timeout
	React.useEffect(() => {
		return () => {
			if (heartTimeoutRef.current) clearTimeout(heartTimeoutRef.current);
		};
	}, []);

	// Like handler with optimistic updates
	const handleLike = useCallback(async (e) => {
		e?.preventDefault();
		e?.stopPropagation();
		if (isLiking) return;

		const originalLiked = localLiked;
		const originalCount = localLikesCount;
		const newLiked = !localLiked;
		const newCount = localLiked ? originalCount - 1 : originalCount + 1;

		// Optimistic update
		setLocalLiked(newLiked);
		setLocalLikesCount(newCount);

		// Update caches
		const updates = { is_liked: newLiked, likes_count: newCount };
		updateQueryCache(queryClient, "feed", "feed", contentId, type, updates);
		updateQueryCache(queryClient, "explore", "explore", contentId, type, updates);

		// Update profile cache if author username is available
		const ownerUsername = item?.author?.username;
		if (ownerUsername) {
			const dataKey = type === "post" ? "posts" : "reels";
			const profileKey = [dataKey, ownerUsername];
			updateProfileCache(queryClient, profileKey, dataKey, contentId, updates);
		}

		setIsLiking(true);
		try {
			if (originalLiked) {
				isPost ? await postsAPI.unlikePost(contentId) : await reelsAPI.unlikeReel(contentId);
			} else {
				isPost ? await postsAPI.likePost(contentId) : await reelsAPI.likeReel(contentId);
				showSnackbar("Liked! ❤️", "success", { duration: 1500 });
			}
		} catch (err) {
			console.error("Failed to like:", err);
			showSnackbar("Failed to like post", "error");

			// Rollback
			setLocalLiked(originalLiked);
			setLocalLikesCount(originalCount);
			const rollback = { is_liked: originalLiked, likes_count: originalCount };
			updateQueryCache(queryClient, "feed", "feed", contentId, type, rollback);
			updateQueryCache(queryClient, "explore", "explore", contentId, type, rollback);
			
			// Rollback profile cache
			if (ownerUsername) {
				const dataKey = type === "post" ? "posts" : "reels";
				const profileKey = [dataKey, ownerUsername];
				updateProfileCache(queryClient, profileKey, dataKey, contentId, rollback);
			}
		} finally {
			setIsLiking(false);
		}
	}, [isLiking, localLiked, localLikesCount, contentId, type, isPost, item?.author?.username, queryClient, showSnackbar]);

	// Double-tap handler
	const handleDoubleTap = useCallback((e) => {
		e.stopPropagation();
		const now = Date.now();
		const DOUBLE_TAP_DELAY = 300;

		if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
			if (!localLiked) handleLike(e);
			setShowHeartAnimation(true);
			if (heartTimeoutRef.current) clearTimeout(heartTimeoutRef.current);
			heartTimeoutRef.current = setTimeout(() => setShowHeartAnimation(false), 1000);
		}
		lastTapRef.current = now;
	}, [localLiked, handleLike]);

	// Delete handler
	const handleDelete = useCallback(async () => {
		if (isDeleting) return;

		setIsDeleting(true);
		const itemType = isPost ? "post" : "reel";
		const ownerUsername = item?.author?.username;

		try {
			// Optimistic removal from caches
			removeFromQueryCache(queryClient, "feed", "feed", contentId, itemType);
			removeFromQueryCache(queryClient, "explore", "explore", contentId, itemType);

			// Remove from profile cache (handle infinite query structure)
			if (ownerUsername) {
				const dataKey = itemType === "post" ? "posts" : "reels";
				const profileKey = [dataKey, ownerUsername];
				
				// Handle infinite query structure for profile cache
				queryClient.setQueryData(profileKey, (oldData) => {
					if (!oldData?.pages) return oldData;
					return {
						...oldData,
						pages: oldData.pages.map((page) => ({
							...page,
							[dataKey]: (page[dataKey] || []).filter(
								(item) => item.id !== contentId
							),
						})),
					};
				});
			}

			// API call
			isPost ? await postsAPI.deletePost(contentId) : await reelsAPI.deleteReel(contentId);

			setShowDeleteConfirm(false);
			setShowOptionsModal(false);
			showSnackbar(`${isPost ? "Post" : "Reel"} deleted successfully!`, "success");

			// Background refresh - also refresh profile cache
			queryClient.invalidateQueries({ queryKey: ["feed"] });
			queryClient.invalidateQueries({ queryKey: ["explore"] });
			if (ownerUsername) {
				const profileQueryKey = [itemType === "post" ? "posts" : "reels", ownerUsername];
				queryClient.invalidateQueries({ queryKey: profileQueryKey });
			}

			onUpdate ? await onUpdate() : navigate("/feed");
		} catch (err) {
			console.error("Failed to delete:", err);
			showSnackbar("Failed to delete. Please try again.", "error");
			queryClient.invalidateQueries({ queryKey: ["feed"] });
			queryClient.invalidateQueries({ queryKey: ["explore"] });
			if (ownerUsername) {
				const profileQueryKey = [itemType === "post" ? "posts" : "reels", ownerUsername];
				queryClient.invalidateQueries({ queryKey: profileQueryKey });
			}
		} finally {
			setIsDeleting(false);
		}
	}, [isDeleting, isPost, contentId, item?.author?.username, queryClient, showSnackbar, onUpdate, navigate]);

	// Share handler
	const handleSharePost = useCallback(async () => {
		const shareUrl = `${window.location.origin}/${isPost ? "post" : "reel"}/${contentId}`;
		try {
			if (navigator.share) {
				await navigator.share({
					title: `Check out this ${isPost ? "post" : "reel"} by ${item.author.username}`,
					url: shareUrl,
				});
			} else {
				await navigator.clipboard.writeText(shareUrl);
				showSnackbar("Link copied to clipboard!", "success", { duration: 2000 });
			}
			setShowOptionsModal(false);
		} catch (err) {
			console.error("Failed to share:", err);
		}
	}, [isPost, contentId, item.author.username, showSnackbar]);

	// Modal handlers (memoized)
	const openOptionsModal = useCallback((e) => {
		e.stopPropagation();
		setShowOptionsModal(true);
	}, []);

	const openPostModal = useCallback((e) => {
		e.stopPropagation();
		setShowPostModal(true);
	}, []);

	const openCommentsModal = useCallback((e) => {
		e.stopPropagation();
		setShowCommentsModal(true);
	}, []);

	const openFactCheckModal = useCallback((e) => {
		e.stopPropagation();
		setShowFactCheckModal(true);
	}, []);

	// Prevent navigation on clickable cards
	const handleProfileClick = useCallback((e) => {
		if (isClickable) e.preventDefault();
		e.stopPropagation();
	}, [isClickable]);

	return (
		<>
			<StyledPostCard clickable={isClickable} onClick={onClick}>
				{/* Header */}
				<StyledHeader component="header">
					<Link
						component={RouterLink}
						to={`/profile/${item.author.username}`}
						onClick={handleProfileClick}
						sx={{
							display: "flex",
							alignItems: "center",
							gap: 1.25,
							textDecoration: "none",
							flex: 1,
							minWidth: 0,
						}}
					>
						<Avatar
							src={item.author.profile_picture ? `${BACKEND_URL}${item.author.profile_picture}` : undefined}
							sx={{
								width: { xs: 28, sm: 32 },
								height: { xs: 28, sm: 32 },
								border: (theme) => `2px solid ${theme.palette.divider}`,
								bgcolor: "primary.main",
								color: "white",
								fontSize: { xs: "0.75rem", sm: "0.875rem" },
								fontWeight: 700,
							}}
						>
							{!item.author.profile_picture && item.author.username.charAt(0).toUpperCase()}
						</Avatar>
						<Typography
							variant="body2"
							sx={{
								fontWeight: 600,
								color: "text.primary",
								fontSize: { xs: "0.75rem", sm: "0.8125rem" },
								whiteSpace: "nowrap",
								overflow: "hidden",
								textOverflow: "ellipsis",
							}}
						>
							{item.author.username}
						</Typography>
					</Link>
					<Stack direction="row" spacing={1.5} alignItems="center">
						{verificationBadge && <Box sx={{ flexShrink: 0 }}>{verificationBadge}</Box>}
						<IconButton
							size="small"
							onClick={openOptionsModal}
							title="More options"
							aria-label="More options"
							sx={{
								color: "text.secondary",
								"&:hover": { bgcolor: "action.hover", color: "text.primary" },
							}}
						>
							<MoreVertIcon sx={{ fontSize: 20 }} />
						</IconButton>
					</Stack>
				</StyledHeader>

				{/* Media */}
				<StyledMediaContainer>
					{isPost && item.image_url && (
						<StyledMediaWrapper onClick={handleDoubleTap} viewMode={viewMode}>
							{!imageLoaded && !imageError && <MediaSkeleton variant="image" />}
							{imageError && <MediaErrorFallback type="image" />}
							{!imageError && (
								<Box
									component="img"
									src={`${BACKEND_URL}${item.image_url}`}
									alt="Post"
									loading={priority ? "eager" : "lazy"}
									fetchPriority={priority ? "high" : "auto"}
									decoding="async"
									onLoad={() => setImageLoaded(true)}
									onError={() => setImageError(true)}
									sx={{
										position: "absolute",
										top: 0,
										left: 0,
										width: "100%",
										height: "100%",
										objectFit: "contain",
										opacity: imageLoaded ? 1 : 0,
										transition: "opacity 0.2s ease-in-out",
									}}
								/>
							)}
							{showHeartAnimation && (
								<HeartOverlay>
									<FavoriteIcon sx={{ fontSize: 100, color: "white" }} />
								</HeartOverlay>
							)}
							{imageLoaded && !imageError && (
								<StyledMaximizeButton onClick={openPostModal} title="View full image" aria-label="View full image">
									<FullscreenIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />
								</StyledMaximizeButton>
							)}
						</StyledMediaWrapper>
					)}

					{!isPost && item.video_url && (
						<StyledMediaWrapper onClick={handleDoubleTap} viewMode={viewMode}>
							{!videoLoaded && !videoError && <MediaSkeleton variant="video" />}
							{videoError && <MediaErrorFallback type="video" />}
							{!videoError && (
								<Box
									component="video"
									ref={videoRef}
									src={`${BACKEND_URL}${item.video_url}`}
									controls
									muted
									playsInline
									preload="metadata"
									key={`${item.id}-${item.type}`} // Force remount on item change
									onLoadedData={() => setVideoLoaded(true)}
									onError={() => setVideoError(true)}
									onCanPlay={() => {
										// Fallback: if loadeddata didn't fire, use canplay
										if (!videoLoaded) setVideoLoaded(true);
									}}
									sx={{
										position: "absolute",
										top: 0,
										left: 0,
										width: "100%",
										height: "100%",
										objectFit: "contain",
										objectPosition: "center",
										opacity: videoLoaded ? 1 : 0,
										transition: "opacity 0.2s ease-in-out",
									}}
								/>
							)}
							{showHeartAnimation && (
								<HeartOverlay>
									<FavoriteIcon sx={{ fontSize: 100, color: "white" }} />
								</HeartOverlay>
							)}
						</StyledMediaWrapper>
					)}
				</StyledMediaContainer>

				{/* Actions */}
				<StyledActions>
					<Stack direction="row" spacing={{ xs: 2, sm: 2 }} alignItems="center">
						<StyledActionButton
							onClick={handleLike}
							liked={localLiked}
							disabled={isLiking || isClickable}
							title={localLiked ? "Unlike" : "Like"}
							aria-label={localLiked ? "Unlike" : "Like"}
						>
							{localLiked ? (
								<FavoriteIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
							) : (
								<FavoriteBorderIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
							)}
						</StyledActionButton>
						<StyledActionButton
							title="Comment"
							disabled={isClickable}
							onClick={openCommentsModal}
						>
							<CommentIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
						</StyledActionButton>
						<StyledActionButton
							title="Share"
							disabled={isClickable}
							onClick={(e) => e.stopPropagation()}
						>
							<ShareIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
						</StyledActionButton>
						{factCheck?.status && ["verified", "disputed", "unverified"].includes(factCheck.status) && (
							<StyledActionButton
								factcheck
								onClick={openFactCheckModal}
								title="View fact-check details"
								aria-label="View fact-check details"
							>
								<InfoIcon sx={{ fontSize: 22 }} />
							</StyledActionButton>
						)}
					</Stack>
					<StyledActionButton
						title="Save"
						disabled={isClickable}
						onClick={(e) => e.stopPropagation()}
					>
						<BookmarkBorderIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
					</StyledActionButton>
				</StyledActions>

				{/* Content (non-clickable mode) */}
				{!isClickable && (
					<>
						<Box sx={{ px: 1.5, pb: 0.5, fontSize: "0.8125rem", color: "text.primary" }}>
							<Typography component="span" sx={{ fontWeight: 600, fontSize: "inherit" }}>
								{localLikesCount}
							</Typography>{" "}
							<Typography component="span" sx={{ fontSize: "inherit" }}>
								{localLikesCount === 1 ? "like" : "likes"}
							</Typography>
						</Box>

						<Box
							sx={{
								px: 1.5,
								pb: 0.5,
								fontSize: "0.8125rem",
								lineHeight: 1.4,
								color: "text.primary",
								maxHeight: 60,
								overflow: "hidden",
								display: "-webkit-box",
								WebkitLineClamp: 2,
								WebkitBoxOrient: "vertical",
							}}
						>
							<Link
								component={RouterLink}
								to={`/profile/${item.author.username}`}
								onClick={(e) => e.stopPropagation()}
								sx={{
									fontWeight: 600,
									color: "text.primary",
									textDecoration: "none",
									"&:hover": { textDecoration: "underline" },
								}}
							>
								{item.author.username}
							</Link>
							{item.caption && (
								<Typography component="span" sx={{ wordWrap: "break-word", overflowWrap: "break-word" }}>
									{" "}{item.caption}
								</Typography>
							)}
						</Box>

						{item.comments_count > 0 && (
							<Button
								onClick={openCommentsModal}
								sx={{
									px: 1.5,
									pb: 1,
									pt: 0.25,
									fontSize: "0.75rem",
									color: "text.secondary",
									textTransform: "none",
									justifyContent: "flex-start",
									minWidth: "auto",
									"&:hover": { bgcolor: "transparent" },
									"&:active": { color: "text.disabled" },
								}}
							>
								View all {item.comments_count} comments
							</Button>
						)}
					</>
				)}

				{/* Pending verification banner */}
				{isClickable && (
					<Box
						sx={{
							fontSize: "0.875rem",
							color: "primary.main",
							fontWeight: 500,
							textAlign: "center",
							p: 1.875,
							bgcolor: (theme) =>
								theme.palette.mode === "dark" ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.02)",
							borderTop: (theme) => `1px solid ${theme.palette.divider}`,
						}}
					>
						This content is pending verification. Click to review and publish.
					</Box>
				)}
			</StyledPostCard>

			{/* Modals */}
			<PostModal
				isOpen={showPostModal}
				onClose={() => setShowPostModal(false)}
				item={item}
				isPost={isPost}
			/>

			<FactCheckModal
				isOpen={showFactCheckModal}
				onClose={() => setShowFactCheckModal(false)}
				factCheck={factCheck}
				renderVerificationBadge={getVerificationBadge}
			/>

			<PostOptionsModal
				isOpen={showOptionsModal}
				onClose={() => setShowOptionsModal(false)}
				isOwnPost={isOwnPost}
				isPost={isPost}
				onDelete={() => {
					setShowOptionsModal(false);
					setShowDeleteConfirm(true);
				}}
				onViewDetails={() => {
					setShowOptionsModal(false);
					navigate(`/${isPost ? "post" : "reel"}/${contentId}`);
				}}
				onShare={handleSharePost}
			/>

			<DeleteConfirmModal
				isOpen={showDeleteConfirm}
				onClose={() => setShowDeleteConfirm(false)}
				isPost={isPost}
				isDeleting={isDeleting}
				onConfirm={handleDelete}
			/>

			<CommentsModal
				open={showCommentsModal}
				onClose={() => setShowCommentsModal(false)}
				contentId={contentId}
				type={type}
				initialCommentsCount={item.comments_count}
			/>
		</>
	);
};

PostCard.propTypes = {
	item: PropTypes.shape({
		id: PropTypes.number.isRequired,
		author: PropTypes.shape({
			id: PropTypes.number,
			username: PropTypes.string,
			profile_picture: PropTypes.string,
		}).isRequired,
		caption: PropTypes.string,
		image_url: PropTypes.string,
		video_url: PropTypes.string,
		likes_count: PropTypes.number,
		comments_count: PropTypes.number,
		is_liked: PropTypes.bool,
		verification_status: PropTypes.oneOf([
			"verified", "disputed", "unverified", "pending", "not_applicable", "no_claims",
		]),
		fact_check: PropTypes.object,
		is_edited: PropTypes.bool,
		type: PropTypes.string,
	}).isRequired,
	type: PropTypes.oneOf(["post", "reel"]).isRequired,
	onUpdate: PropTypes.func,
	onClick: PropTypes.func,
	priority: PropTypes.bool,
	viewMode: PropTypes.oneOf(["feed", "grid"]),
};

// Optimized memo comparison
const areEqual = (prev, next) => {
	// Fast path: ID or type changed
	if (prev.item.id !== next.item.id || prev.type !== next.type) return false;

	// Check mutable item properties
	const itemKeys = ["likes_count", "comments_count", "is_liked", "verification_status", "caption"];
	for (const key of itemKeys) {
		if (prev.item[key] !== next.item[key]) return false;
	}

	// Check author
	const { author: prevAuthor } = prev.item;
	const { author: nextAuthor } = next.item;
	if (
		prevAuthor?.id !== nextAuthor?.id ||
		prevAuthor?.username !== nextAuthor?.username ||
		prevAuthor?.profile_picture !== nextAuthor?.profile_picture
	) {
		return false;
	}

	// Check props
	return (
		prev.onUpdate === next.onUpdate &&
		prev.onClick === next.onClick &&
		prev.priority === next.priority &&
		prev.viewMode === next.viewMode
	);
};

export default memo(PostCard, areEqual);