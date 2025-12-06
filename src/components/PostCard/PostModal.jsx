import { Close as CloseIcon, Image as ImageIcon } from "@mui/icons-material";
import {
	Avatar,
	alpha,
	Box,
	Dialog,
	DialogContent,
	IconButton,
	Link,
	Typography,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import PropTypes from "prop-types";
import { memo } from "react";
import { Link as RouterLink } from "react-router-dom";
import { BACKEND_URL } from "../../services/api";
import MobileBottomSheet from "../mobile/MobileBottomSheet";

// ==================== COMPONENT ====================
const PostModal = ({ isOpen, onClose, item, isPost }) => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));

	const mediaUrl = isPost ? item.image_url : item.video_url;
	const fullMediaUrl = mediaUrl ? `${BACKEND_URL}${mediaUrl}` : null;

	// Mobile: Bottom Sheet
	if (isMobile) {
		return (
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
				<Box
					sx={{
						position: "relative",
						width: "100%",
						minHeight: "50vh",
						maxHeight: "60vh",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						overflow: "hidden",
						bgcolor: theme.palette.mode === "dark" ? "background.default" : "background.paper",
					}}
				>
					{isPost && item.image_url && (
						<Box
							component="img"
							src={fullMediaUrl}
							alt="Post"
							loading="lazy"
							sx={{
								maxWidth: "100%",
								maxHeight: "100%",
								objectFit: "contain",
							}}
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
							sx={{
								width: "100%",
								height: "100%",
								objectFit: "contain",
							}}
						/>
					)}
				</Box>

				{/* Post Info */}
				<Box sx={{ p: 3, flex: 1 }}>
					<Box
						component={RouterLink}
						to={`/profile/${item.author.username}`}
						sx={{
							display: "flex",
							alignItems: "center",
							gap: 1.5,
							mb: 2,
							p: 1.5,
							borderRadius: 2,
							bgcolor: theme.palette.mode === "dark"
								? alpha(theme.palette.background.default, 0.6)
								: alpha("#fff", 0.8),
							border: `1px solid ${alpha(theme.palette.divider, 0.3)}`,
							textDecoration: "none",
							transition: "all 0.2s ease",
							"&:hover": {
								bgcolor: theme.palette.mode === "dark"
									? alpha(theme.palette.background.default, 0.8)
									: alpha("#fff", 1),
								borderColor: alpha(theme.palette.primary.main, 0.3),
							},
						}}
					>
						<Avatar
							src={item.author.profile_picture ? `${BACKEND_URL}${item.author.profile_picture}` : undefined}
							sx={{
								width: 44,
								height: 44,
								border: `2px solid ${theme.palette.primary.main}`,
								bgcolor: "primary.main",
								color: "white",
								fontSize: "1.1rem",
								fontWeight: 700,
							}}
						>
							{!item.author.profile_picture && item.author.username.charAt(0).toUpperCase()}
						</Avatar>
						<Box sx={{ flex: 1 }}>
							<Typography
								variant="body1"
								sx={{
									fontWeight: 700,
									color: "text.primary",
									fontSize: "0.9375rem",
									letterSpacing: "-0.01em",
								}}
							>
								{item.author.username}
							</Typography>
							<Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>
								View profile
							</Typography>
						</Box>
					</Box>

					{item.caption && (
						<Box
							sx={{
								p: 2,
								borderRadius: 2,
								bgcolor: theme.palette.mode === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)",
								border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
								mt: 2,
							}}
						>
							<Typography sx={{ fontSize: "0.9375rem", lineHeight: 1.7, color: "text.primary", wordBreak: "break-word" }}>
								<Typography
									component="span"
									sx={{
										fontWeight: 700,
										background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
										WebkitBackgroundClip: "text",
										WebkitTextFillColor: "transparent",
										backgroundClip: "text",
									}}
								>
									{item.author.username}
								</Typography>{" "}
								<Typography component="span">{item.caption}</Typography>
							</Typography>
						</Box>
					)}
				</Box>
			</MobileBottomSheet>
		);
	}

	// Desktop: Dialog
	return (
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
					</Box>
				</Box>
			</DialogContent>
		</Dialog>
	);
};

PostModal.propTypes = {
	isOpen: PropTypes.bool.isRequired,
	onClose: PropTypes.func.isRequired,
	item: PropTypes.object.isRequired,
	isPost: PropTypes.bool.isRequired,
};

export default memo(PostModal);