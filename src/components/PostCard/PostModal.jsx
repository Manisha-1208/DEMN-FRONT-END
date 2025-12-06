import {
	CheckCircle as CheckCircleIcon,
	Close as CloseIcon,
	Comment as CommentIcon,
	Image as ImageIcon,
	Info as InfoIcon,
	Warning as WarningIcon,
} from "@mui/icons-material";
import {
	Avatar,
	Box,
	Button,
	Chip,
	Dialog,
	DialogContent,
	IconButton,
	Link,
	Stack,
	Typography,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import PropTypes from "prop-types";
import { memo, useState, useCallback } from "react";
import { Link as RouterLink } from "react-router-dom";
import { BACKEND_URL } from "../../services/api";
import { MobileBottomSheet, mobilePostViewModalStyles } from "../mobile";
import CommentsModal from "./CommentsModal";
import FactCheckModal from "./FactCheckModal";

// Verification badge renderer (same as PostCard)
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
const PostModal = ({ isOpen, onClose, item, isPost }) => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const [showCommentsModal, setShowCommentsModal] = useState(false);
	const [showFactCheckModal, setShowFactCheckModal] = useState(false);

	const mediaUrl = isPost ? item.image_url : item.video_url;
	const fullMediaUrl = mediaUrl ? `${BACKEND_URL}${mediaUrl}` : null;
	const factCheck = item.fact_check;
	const contentId = item.id;
	const type = isPost ? "post" : "reel";

	const handleOpenComments = useCallback((e) => {
		if (e) {
			e.stopPropagation();
			e.preventDefault();
		}
		setShowCommentsModal(true);
	}, []);

	const handleOpenFactCheck = useCallback((e) => {
		if (e) {
			e.stopPropagation();
			e.preventDefault();
		}
		setShowFactCheckModal(true);
	}, []);

	return (
		<>
			{isMobile ? (
				<MobileBottomSheet
					open={isOpen}
					onOpen={() => {}}
					onClose={onClose}
					title="Post"
					titleIcon={<ImageIcon />}
					showCloseButton
					showDragHandle
					fullHeight
					maxHeight="95vh"
					contentSx={{ p: 0, display: "flex", flexDirection: "column" }}
				>
					{/* Media Container */}
					<Box sx={mobilePostViewModalStyles.mediaContainer}>
						{isPost && item.image_url && (
							<Box
								component="img"
								src={fullMediaUrl}
								alt="Post"
								loading="lazy"
								sx={mobilePostViewModalStyles.media}
							/>
						)}
						{!isPost && item.video_url && (
							<Box
								component="video"
								src={fullMediaUrl}
								controls
								autoPlay
								muted
								playsInline
								sx={{ ...mobilePostViewModalStyles.media, width: "100%", height: "100%" }}
							/>
						)}
					</Box>

					{/* Post Info */}
					<Box sx={mobilePostViewModalStyles.infoContainer}>
						<Box
							component={RouterLink}
							to={`/profile/${item.author.username}`}
							sx={mobilePostViewModalStyles.authorSection}
						>
							<Avatar
								src={item.author.profile_picture ? `${BACKEND_URL}${item.author.profile_picture}` : undefined}
								sx={mobilePostViewModalStyles.authorAvatar}
							>
								{!item.author.profile_picture && item.author.username.charAt(0).toUpperCase()}
							</Avatar>
							<Box sx={mobilePostViewModalStyles.authorInfo}>
								<Typography variant="body1" sx={mobilePostViewModalStyles.authorUsername}>
									{item.author.username}
								</Typography>
								<Typography variant="caption" sx={mobilePostViewModalStyles.viewProfileText}>
									View profile
								</Typography>
							</Box>
						</Box>

						{/* Like Count */}
						{item.likes_count > 0 && (
							<Box sx={{ px: 1.5, py: 1 }}>
								<Typography sx={{ fontSize: "0.875rem", fontWeight: 600, color: "text.primary" }}>
									{item.likes_count} {item.likes_count === 1 ? "like" : "likes"}
								</Typography>
							</Box>
						)}

						{item.caption && (
							<Box sx={mobilePostViewModalStyles.captionContainer}>
								<Typography sx={mobilePostViewModalStyles.captionText}>
									<Typography component="span" sx={mobilePostViewModalStyles.captionUsername}>
										{item.author.username}
									</Typography>{" "}
									<Typography component="span">{item.caption}</Typography>
								</Typography>
							</Box>
						)}

						{/* Action Buttons */}
						<Stack direction="row" spacing={2} sx={{ px: 1.5, py: 1.5, borderTop: 1, borderColor: "divider" }}>
							{item.comments_count > 0 && (
								<Button
									startIcon={<CommentIcon />}
									onClick={handleOpenComments}
									sx={{
										color: "text.primary",
										textTransform: "none",
										fontSize: "0.875rem",
										fontWeight: 500,
									}}
								>
									{item.comments_count} {item.comments_count === 1 ? "comment" : "comments"}
								</Button>
							)}
							{factCheck?.status && ["verified", "disputed", "unverified"].includes(factCheck.status) && (
								<Button
									startIcon={<InfoIcon />}
									onClick={handleOpenFactCheck}
									sx={{
										color: "text.primary",
										textTransform: "none",
										fontSize: "0.875rem",
										fontWeight: 500,
									}}
								>
									Fact Check
								</Button>
							)}
						</Stack>
					</Box>
				</MobileBottomSheet>
			) : (
				<Dialog
					open={isOpen}
					onClose={onClose}
					maxWidth="xl"
					fullWidth
					PaperProps={{ sx: { borderRadius: 3, m: 2 } }}
					sx={{ "& .MuiBackdrop-root": { backdropFilter: "blur(4px)" } }}
				>
					<IconButton
						aria-label="Close dialog"
						onClick={onClose}
						sx={{
							position: "absolute",
							right: 8,
							top: 8,
							color: "text.secondary",
							opacity: 0.7,
							zIndex: 1,
							"&:hover": { opacity: 1, bgcolor: "action.hover" },
						}}
					>
						<CloseIcon />
					</IconButton>

					<DialogContent sx={{ p: 0 }}>
						<Box
							sx={{
								display: "flex",
								flexDirection: "row",
								minHeight: "70vh",
								maxHeight: "90vh",
							}}
						>
							{/* Media Side */}
							<Box
								sx={{
									flex: 1.5,
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									bgcolor: (theme) =>
										theme.palette.mode === "dark" ? "background.default" : "background.paper",
									overflow: "hidden",
									borderRight: (theme) => `1px solid ${theme.palette.divider}`,
								}}
							>
								{isPost && item.image_url && (
									<Box
										component="img"
										src={fullMediaUrl}
										alt="Post"
										loading="lazy"
										sx={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain" }}
									/>
								)}
								{!isPost && item.video_url && (
									<Box
										component="video"
										src={fullMediaUrl}
										controls
										autoPlay
										muted
										playsInline
										sx={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain" }}
									/>
								)}
							</Box>

							{/* Info Side */}
							<Box
								sx={{
									flex: 1,
									maxWidth: 400,
									p: 2,
									borderLeft: (theme) => `1px solid ${theme.palette.divider}`,
									display: "flex",
									flexDirection: "column",
								}}
							>
								<Box sx={{ pb: 2, borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}>
									<Link
										component={RouterLink}
										to={`/profile/${item.author.username}`}
										sx={{ display: "flex", alignItems: "center", gap: 1.25, textDecoration: "none" }}
									>
										<Avatar
											src={item.author.profile_picture ? `${BACKEND_URL}${item.author.profile_picture}` : undefined}
											sx={{
												width: 32,
												height: 32,
												border: (theme) => `2px solid ${theme.palette.divider}`,
												bgcolor: "primary.main",
												color: "white",
												fontSize: "0.875rem",
												fontWeight: 700,
											}}
										>
											{!item.author.profile_picture && item.author.username.charAt(0).toUpperCase()}
										</Avatar>
										<Typography
											variant="body2"
											sx={{ fontWeight: 600, color: "text.primary", fontSize: "0.8125rem" }}
										>
											{item.author.username}
										</Typography>
									</Link>
								</Box>

								{/* Like Count */}
								{item.likes_count > 0 && (
									<Box sx={{ px: 2, py: 1.5, borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}>
										<Typography sx={{ fontSize: "0.875rem", fontWeight: 600, color: "text.primary" }}>
											{item.likes_count} {item.likes_count === 1 ? "like" : "likes"}
										</Typography>
									</Box>
								)}

								{item.caption && (
									<Box
										sx={{
											p: 2,
											flex: 1,
											overflowY: "auto",
											fontSize: "0.875rem",
											lineHeight: 1.6,
											color: "text.primary",
										}}
									>
										<Typography component="span" sx={{ fontWeight: 600 }}>
											{item.author.username}
										</Typography>{" "}
										<Typography component="span">{item.caption}</Typography>
									</Box>
								)}

								{/* Action Buttons */}
								<Stack 
									direction="row" 
									spacing={2} 
									sx={{ 
										px: 2, 
										py: 1.5, 
										borderTop: (theme) => `1px solid ${theme.palette.divider}`,
										flexShrink: 0,
									}}
								>
									{item.comments_count > 0 && (
										<Button
											startIcon={<CommentIcon />}
											onClick={handleOpenComments}
											sx={{
												color: "text.primary",
												textTransform: "none",
												fontSize: "0.875rem",
												fontWeight: 500,
											}}
										>
											{item.comments_count} {item.comments_count === 1 ? "comment" : "comments"}
										</Button>
									)}
									{factCheck?.status && ["verified", "disputed", "unverified"].includes(factCheck.status) && (
										<Button
											startIcon={<InfoIcon />}
											onClick={handleOpenFactCheck}
											sx={{
												color: "text.primary",
												textTransform: "none",
												fontSize: "0.875rem",
												fontWeight: 500,
											}}
										>
											Fact Check
										</Button>
									)}
								</Stack>
							</Box>
						</Box>
					</DialogContent>
				</Dialog>
			)}

			{/* Modals - Higher z-index to appear above MobileBottomSheet */}
			<CommentsModal
				open={showCommentsModal}
				onClose={() => setShowCommentsModal(false)}
				contentId={contentId}
				type={type}
				initialCommentsCount={item.comments_count}
			/>

			<FactCheckModal
				isOpen={showFactCheckModal}
				onClose={() => setShowFactCheckModal(false)}
				factCheck={factCheck}
				renderVerificationBadge={getVerificationBadge}
			/>
		</>
	);
};

PostModal.propTypes = {
	isOpen: PropTypes.bool.isRequired,
	onClose: PropTypes.func.isRequired,
	item: PropTypes.object.isRequired,
	isPost: PropTypes.bool.isRequired,
};

export default memo(PostModal);