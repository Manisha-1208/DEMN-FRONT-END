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
	Link,
	Stack,
	styled,
	Typography,
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { memo, useCallback, useEffect, useRef, useState } from "react";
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

// =============================================================================
// STYLED COMPONENTS - Instagram-like design
// =============================================================================
const StyledCard = styled(Card, {
	shouldForwardProp: (prop) => prop !== "clickable",
})(({ theme, clickable }) => ({
	background: theme.palette.background.paper,
	overflow: "hidden",
	display: "flex",
	flexDirection: "column",
	height: "100%",
	position: "relative",
	cursor: clickable ? "pointer" : "default",
	// Mobile: edge-to-edge seamless stacking
	borderRadius: 0,
	margin: 0,
	border: "none",
	borderTop: `1px solid ${theme.palette.divider}`,
	// Tablet+: card appearance
	[theme.breakpoints.up("sm")]: {
		borderRadius: theme.spacing(1.25),
		marginBottom: theme.spacing(1.25),
		border: `1px solid ${theme.palette.divider}`,
	},
	// Hover only on non-touch devices
	"@media (hover: hover) and (pointer: fine)": {
		transition: "transform 0.2s ease, box-shadow 0.2s ease",
		"&:hover": {
			boxShadow: clickable ? theme.shadows[8] : theme.shadows[2],
			[theme.breakpoints.up("sm")]: {
				transform: clickable ? "translateY(-2px)" : "none",
			},
		},
	},
}));

const Header = styled(Box)(({ theme }) => ({
	padding: theme.spacing(1, 1.5),
	display: "flex",
	alignItems: "center",
	justifyContent: "space-between",
	gap: theme.spacing(1),
	flexShrink: 0,
}));

const MediaContainer = styled(Box)({
	position: "relative",
	width: "100%",
	overflow: "hidden",
	flexShrink: 0,
});

const MediaWrapper = styled(Box, {
	shouldForwardProp: (prop) => prop !== "viewMode",
})(({ viewMode }) => ({
	position: "relative",
	width: "100%",
	aspectRatio: viewMode === "grid" ? "1 / 1" : "4 / 5",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	overflow: "hidden",
	"& > img, & > video": {
		width: "100%",
		height: "100%",
		objectFit: viewMode === "grid" ? "cover" : "contain",
	},
}));

const HeartOverlay = styled(Box)(() => ({
	position: "absolute",
	top: "50%",
	left: "50%",
	transform: "translate(-50%, -50%) scale(0)",
	zIndex: 10,
	pointerEvents: "none",
	filter: "drop-shadow(0 0 10px rgba(0,0,0,0.3))",
	opacity: 0,
	"&.animate": {
		animation: "heartPop 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards",
	},
	"@keyframes heartPop": {
		"0%": { transform: "translate(-50%, -50%) scale(0)", opacity: 0 },
		"15%": { transform: "translate(-50%, -50%) scale(1.2)", opacity: 1 },
		"30%": { transform: "translate(-50%, -50%) scale(0.95)", opacity: 1 },
		"45%": { transform: "translate(-50%, -50%) scale(1.1)", opacity: 1 },
		"80%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
		"100%": { transform: "translate(-50%, -50%) scale(0)", opacity: 0 },
	},
}));

const ExpandButton = styled(IconButton)(({ theme }) => ({
	position: "absolute",
	bottom: theme.spacing(1.5),
	right: theme.spacing(1.5),
	background: "transparent",
	color:
		theme.palette.mode === "dark"
			? "rgba(255,255,255,0.95)"
			: "rgba(0,0,0,0.85)",
	zIndex: 2,
	width: 36,
	height: 36,
	transition: "transform 0.2s ease",
	"& svg": {
		filter:
			theme.palette.mode === "dark"
				? "drop-shadow(0 2px 4px rgba(0,0,0,0.6))"
				: "drop-shadow(0 2px 4px rgba(255,255,255,0.8))",
	},
	"&:hover": {
		background: "transparent",
		transform: "scale(1.1)",
	},
	[theme.breakpoints.down("sm")]: {
		width: 32,
		height: 32,
		bottom: theme.spacing(1),
		right: theme.spacing(1),
	},
}));

const Actions = styled(Box)(({ theme }) => ({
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

const ActionButton = styled(IconButton, {
	shouldForwardProp: (prop) => !["liked", "factcheck"].includes(prop),
})(({ theme, liked, factcheck }) => ({
	// Mobile: 44x44px touch targets (WCAG AAA)
	width: 44,
	height: 44,
	padding: theme.spacing(1.25),
	color: liked ? theme.palette.error.main : theme.palette.text.primary,
	transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
	position: "relative",
	// Desktop: slightly smaller
	[theme.breakpoints.up("sm")]: {
		width: 40,
		height: 40,
		padding: theme.spacing(1),
	},
	...(liked && {
		animation: "heartBeat 0.6s ease",
		"& svg": { filter: `drop-shadow(0 0 4px ${theme.palette.error.main})` },
	}),
	...(factcheck && {
		color: theme.palette.warning.main,
		"&:hover:not(:disabled)": {
			background: alpha(theme.palette.warning.main, 0.1),
			transform: "scale(1.1)",
		},
	}),
	"&:hover:not(:disabled)": {
		background: theme.palette.action.hover,
		transform: "scale(1.1)",
	},
	"&:active:not(:disabled)": {
		transform: "scale(0.85)",
	},
	"&:disabled": {
		opacity: 0.4,
		cursor: "not-allowed",
	},
	"@keyframes heartBeat": {
		"0%, 100%": { transform: "scale(1)" },
		"10%": { transform: "scale(0.9)" },
		"30%": { transform: "scale(1.3)" },
		"50%": { transform: "scale(1.2)" },
	},
}));

// =============================================================================
// CACHE UPDATE UTILITIES - Eliminates duplicate code
// =============================================================================
const updateCacheItem = (queryClient, queryKey, contentId, type, updates) => {
	queryClient.setQueryData([queryKey], (oldData) => {
		if (!oldData?.pages) return oldData;
		const dataKey = queryKey === "feed" ? "feed" : "explore";
		let changed = false;

		const newPages = oldData.pages.map((page) => {
			if (!page[dataKey]) return page;
			const newItems = page[dataKey].map((item) => {
				if (item.id === contentId && item.type === type) {
					changed = true;
					return { ...item, ...updates };
				}
				return item;
			});
			return changed ? { ...page, [dataKey]: newItems } : page;
		});

		return changed ? { ...oldData, pages: newPages } : oldData;
	});
};

const removeFromCache = (queryClient, queryKey, contentId, type) => {
	queryClient.setQueryData([queryKey], (oldData) => {
		if (!oldData?.pages) return oldData;
		const dataKey = queryKey === "feed" ? "feed" : "explore";
		return {
			...oldData,
			pages: oldData.pages.map((page) => ({
				...page,
				[dataKey]: (page[dataKey] || []).filter(
					(item) => !(item.id === contentId && item.type === type),
				),
			})),
		};
	});
};

// =============================================================================
// VERIFICATION BADGE - Memoized sub-component
// =============================================================================
const VerificationBadge = memo(({ status }) => {
	const badges = {
		verified: {
			text: "Verified",
			color: "success",
			icon: <CheckCircleIcon sx={{ fontSize: 12 }} />,
		},
		disputed: {
			text: "Disputed",
			color: "error",
			icon: <WarningIcon sx={{ fontSize: 12 }} />,
		},
		unverified: { text: "Unverified", color: "default", icon: null },
		pending: { text: "Pending", color: "default", icon: null },
	};

	if (!status || status === "not_applicable" || status === "no_claims")
		return null;

	const badge = badges[status] || badges.unverified;
	return (
		<Chip
			label={badge.text}
			size="small"
			icon={badge.icon}
			color={badge.color}
			sx={{
				height: 20,
				fontSize: "0.65rem",
				fontWeight: 600,
				textTransform: "capitalize",
				letterSpacing: "0.3px",
				"& .MuiChip-icon": { fontSize: 12, ml: 0.5 },
			}}
		/>
	);
});
VerificationBadge.displayName = "VerificationBadge";

// =============================================================================
// MAIN POSTCARD COMPONENT
// =============================================================================
const PostCard = ({
	item,
	type,
	onUpdate,
	onClick,
	priority = false,
	viewMode = "feed",
}) => {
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

	// UI states
	const [isLiking, setIsLiking] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const [imageLoaded, setImageLoaded] = useState(false);
	const [imageError, setImageError] = useState(false);
	const [videoLoaded, setVideoLoaded] = useState(false);
	const [videoError, setVideoError] = useState(false);
	const [showHeartAnimation, setShowHeartAnimation] = useState(false);

	// Optimistic UI state
	const [localLiked, setLocalLiked] = useState(item.is_liked);
	const [localLikesCount, setLocalLikesCount] = useState(item.likes_count);

	// Refs
	const lastTapRef = useRef(0);
	const heartRef = useRef(null);

	// Derived values
	const isPost = type === "post";
	const contentId = item.id;
	const isOwnPost = user && item.author && user.id === item.author.id;
	const isClickable = !!onClick;
	const factCheck = item.fact_check;

	// Sync local state with props
	useEffect(() => {
		setLocalLikesCount(item.likes_count);
	}, [item.likes_count]);

	useEffect(() => {
		setLocalLiked(item.is_liked);
	}, [item.is_liked]);

	// =============================================================================
	// EVENT HANDLERS
	// =============================================================================
	const handleDoubleTap = useCallback(
		(e) => {
			e.stopPropagation();
			const now = Date.now();
			if (now - lastTapRef.current < 300) {
				// Double tap detected
				if (!localLiked) handleLike(e);
				setShowHeartAnimation(true);
				// Trigger CSS animation
				if (heartRef.current) {
					heartRef.current.classList.remove("animate");
					void heartRef.current.offsetWidth; // Force reflow
					heartRef.current.classList.add("animate");
				}
				setTimeout(() => setShowHeartAnimation(false), 800);
			}
			lastTapRef.current = now;
		},
		[localLiked],
	);

	const handleLike = useCallback(
		async (e) => {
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
			updateCacheItem(queryClient, "feed", contentId, type, {
				is_liked: newLiked,
				likes_count: newCount,
			});
			updateCacheItem(queryClient, "explore", contentId, type, {
				is_liked: newLiked,
				likes_count: newCount,
			});

			setIsLiking(true);
			try {
				if (originalLiked) {
					isPost
						? await postsAPI.unlikePost(contentId)
						: await reelsAPI.unlikeReel(contentId);
				} else {
					isPost
						? await postsAPI.likePost(contentId)
						: await reelsAPI.likeReel(contentId);
					showSnackbar("Liked! ❤️", "success", { duration: 1500 });
				}
			} catch (err) {
				console.error("Failed to like:", err);
				showSnackbar("Failed to like post", "error");
				// Rollback
				setLocalLiked(originalLiked);
				setLocalLikesCount(originalCount);
				updateCacheItem(queryClient, "feed", contentId, type, {
					is_liked: originalLiked,
					likes_count: originalCount,
				});
				updateCacheItem(queryClient, "explore", contentId, type, {
					is_liked: originalLiked,
					likes_count: originalCount,
				});
			} finally {
				setIsLiking(false);
			}
		},
		[
			isLiking,
			localLiked,
			localLikesCount,
			contentId,
			type,
			isPost,
			queryClient,
			showSnackbar,
		],
	);

	const handleDelete = useCallback(async () => {
		if (isDeleting) return;
		setIsDeleting(true);

		const itemType = isPost ? "post" : "reel";

		// Optimistic removal from caches
		removeFromCache(queryClient, "feed", contentId, itemType);
		removeFromCache(queryClient, "explore", contentId, itemType);

		// Remove from profile cache
		const ownerUsername = item?.author?.username;
		if (ownerUsername) {
			const profileKey = [
				itemType === "post" ? "posts" : "reels",
				ownerUsername,
			];
			queryClient.setQueryData(profileKey, (oldData) => {
				if (!Array.isArray(oldData)) return oldData;
				return oldData.filter((entry) => entry?.id !== contentId);
			});
		}

		try {
			isPost
				? await postsAPI.deletePost(contentId)
				: await reelsAPI.deleteReel(contentId);
			setShowDeleteConfirm(false);
			setShowOptionsModal(false);
			showSnackbar(
				`${isPost ? "Post" : "Reel"} deleted successfully!`,
				"success",
			);
			queryClient.invalidateQueries({ queryKey: ["feed"] });
			queryClient.invalidateQueries({ queryKey: ["explore"] });
			onUpdate ? await onUpdate() : navigate("/feed");
		} catch (err) {
			console.error("Failed to delete:", err);
			showSnackbar("Failed to delete. Please try again.", "error");
			queryClient.invalidateQueries({ queryKey: ["feed"] });
			queryClient.invalidateQueries({ queryKey: ["explore"] });
		} finally {
			setIsDeleting(false);
		}
	}, [
		isDeleting,
		isPost,
		contentId,
		item?.author?.username,
		queryClient,
		showSnackbar,
		onUpdate,
		navigate,
	]);

	const handleShare = useCallback(async () => {
		const shareUrl = `${window.location.origin}/${isPost ? "post" : "reel"}/${contentId}`;
		try {
			if (navigator.share) {
				await navigator.share({
					title: `Check out this ${isPost ? "post" : "reel"} by ${item.author.username}`,
					url: shareUrl,
				});
			} else {
				await navigator.clipboard.writeText(shareUrl);
				showSnackbar("Link copied to clipboard!", "success", {
					duration: 2000,
				});
			}
			setShowOptionsModal(false);
		} catch (err) {
			console.error("Failed to share:", err);
		}
	}, [isPost, contentId, item.author.username, showSnackbar]);

	const stopProp = useCallback((e) => e.stopPropagation(), []);

	// Render verification badge helper for FactCheckModal
	const renderVerificationBadge = useCallback(
		(status) => <VerificationBadge status={status} />,
		[],
	);

	// =============================================================================
	// RENDER
	// =============================================================================
	return (
		<>
			<StyledCard clickable={isClickable} onClick={onClick}>
				{/* Header */}
				<Header component="header">
					<Link
						component={RouterLink}
						to={`/profile/${item.author.username}`}
						onClick={(e) => {
							if (isClickable) e.preventDefault();
							stopProp(e);
						}}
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
							src={
								item.author.profile_picture
									? `${BACKEND_URL}${item.author.profile_picture}`
									: undefined
							}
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
							{!item.author.profile_picture &&
								item.author.username?.charAt(0).toUpperCase()}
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
						<VerificationBadge status={item.verification_status} />
						<IconButton
							size="small"
							onClick={(e) => {
								stopProp(e);
								setShowOptionsModal(true);
							}}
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
				</Header>

				{/* Media Content */}
				<MediaContainer>
					{isPost && item.image_url && (
						<MediaWrapper onClick={handleDoubleTap} viewMode={viewMode}>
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
										inset: 0,
										width: "100%",
										height: "100%",
										objectFit: "contain",
										opacity: imageLoaded ? 1 : 0,
										transition: "opacity 0.2s ease-in-out",
									}}
								/>
							)}
							<HeartOverlay
								ref={heartRef}
								className={showHeartAnimation ? "animate" : ""}
							>
								<FavoriteIcon sx={{ fontSize: 100, color: "white" }} />
							</HeartOverlay>
							{imageLoaded && !imageError && (
								<ExpandButton
									onClick={(e) => {
										stopProp(e);
										setShowPostModal(true);
									}}
									title="View full image"
									aria-label="View full image"
								>
									<FullscreenIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />
								</ExpandButton>
							)}
						</MediaWrapper>
					)}

					{!isPost && item.video_url && (
						<MediaWrapper onClick={handleDoubleTap} viewMode={viewMode}>
							{!videoLoaded && !videoError && <MediaSkeleton variant="video" />}
							{videoError && <MediaErrorFallback type="video" />}
							{!videoError && (
								<Box
									component="video"
									src={`${BACKEND_URL}${item.video_url}`}
									controls
									muted
									playsInline
									preload="metadata"
									onLoadedData={() => setVideoLoaded(true)}
									onError={() => setVideoError(true)}
									sx={{
										position: "absolute",
										inset: 0,
										width: "100%",
										height: "100%",
										objectFit: "contain",
										opacity: videoLoaded ? 1 : 0,
										transition: "opacity 0.2s ease-in-out",
									}}
								/>
							)}
							<HeartOverlay
								ref={heartRef}
								className={showHeartAnimation ? "animate" : ""}
							>
								<FavoriteIcon sx={{ fontSize: 100, color: "white" }} />
							</HeartOverlay>
						</MediaWrapper>
					)}
				</MediaContainer>

				{/* Actions */}
				<Actions>
					<Stack direction="row" spacing={{ xs: 2, sm: 2 }} alignItems="center">
						<ActionButton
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
						</ActionButton>
						<ActionButton
							title="Comment"
							disabled={isClickable}
							onClick={(e) => {
								stopProp(e);
								setShowCommentsModal(true);
							}}
						>
							<CommentIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
						</ActionButton>
						<ActionButton
							title="Share"
							disabled={isClickable}
							onClick={stopProp}
						>
							<ShareIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
						</ActionButton>
						{factCheck?.status &&
							["verified", "disputed", "unverified"].includes(
								factCheck.status,
							) && (
								<ActionButton
									factcheck
									onClick={(e) => {
										stopProp(e);
										setShowFactCheckModal(true);
									}}
									title="View fact-check details"
									aria-label="View fact-check details"
								>
									<InfoIcon sx={{ fontSize: 22 }} />
								</ActionButton>
							)}
					</Stack>
					<ActionButton title="Save" disabled={isClickable} onClick={stopProp}>
						<BookmarkBorderIcon sx={{ fontSize: { xs: 22, sm: 20 } }} />
					</ActionButton>
				</Actions>

				{/* Likes, Caption, Comments */}
				{!isClickable && (
					<>
						<Box
							sx={{
								px: 1.5,
								pb: 0.5,
								fontSize: "0.8125rem",
								color: "text.primary",
							}}
						>
							<Typography
								component="span"
								sx={{ fontWeight: 600, fontSize: "inherit" }}
							>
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
								onClick={stopProp}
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
								<Typography
									component="span"
									sx={{ wordWrap: "break-word", overflowWrap: "break-word" }}
								>
									{" "}
									{item.caption}
								</Typography>
							)}
						</Box>

						{item.comments_count > 0 && (
							<Button
								onClick={(e) => {
									stopProp(e);
									setShowCommentsModal(true);
								}}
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

				{/* Pending Verification Banner */}
				{isClickable && (
					<Box
						sx={{
							fontSize: "0.875rem",
							color: "primary.main",
							fontWeight: 500,
							textAlign: "center",
							p: 1.875,
							bgcolor: (theme) =>
								theme.palette.mode === "dark"
									? "rgba(0,0,0,0.3)"
									: "rgba(0,0,0,0.02)",
							borderTop: (theme) => `1px solid ${theme.palette.divider}`,
						}}
					>
						This content is pending verification. Click to review and publish.
					</Box>
				)}
			</StyledCard>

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
				item={item}
				renderVerificationBadge={renderVerificationBadge}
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
				onShare={handleShare}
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
			"verified",
			"disputed",
			"unverified",
			"pending",
			"not_applicable",
			"no_claims",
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

// Custom comparison for memo - prevents unnecessary re-renders
const areEqual = (prevProps, nextProps) => {
	if (prevProps.item.id !== nextProps.item.id) return false;
	if (prevProps.type !== nextProps.type) return false;
	if (prevProps.item.likes_count !== nextProps.item.likes_count) return false;
	if (prevProps.item.comments_count !== nextProps.item.comments_count)
		return false;
	if (prevProps.item.is_liked !== nextProps.item.is_liked) return false;
	if (prevProps.item.verification_status !== nextProps.item.verification_status)
		return false;
	if (prevProps.item.caption !== nextProps.item.caption) return false;
	if (prevProps.item.author?.id !== nextProps.item.author?.id) return false;
	if (prevProps.item.author?.username !== nextProps.item.author?.username)
		return false;
	if (
		prevProps.item.author?.profile_picture !==
		nextProps.item.author?.profile_picture
	)
		return false;
	if (prevProps.onUpdate !== nextProps.onUpdate) return false;
	if (prevProps.onClick !== nextProps.onClick) return false;
	if (prevProps.priority !== nextProps.priority) return false;
	if (prevProps.viewMode !== nextProps.viewMode) return false;
	return true;
};

export default memo(PostCard, areEqual);
