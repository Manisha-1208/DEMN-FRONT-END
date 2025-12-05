import { Close as CloseIcon } from "@mui/icons-material";
import {
	Avatar,
	Box,
	Dialog,
	DialogContent,
	IconButton,
	keyframes,
	Link,
	styled,
	Typography,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import PropTypes from "prop-types";
import { Link as RouterLink } from "react-router-dom";
import { BACKEND_URL } from "../../services/api";
import CommentSection from "../CommentSection";
import MobileBottomSheet from "../mobile/MobileBottomSheet";

// ==================== ANIMATIONS (YOUR USPs) ====================

const shimmerFlow = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const imageReveal = keyframes`
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
`;

// ==================== STYLED COMPONENTS ====================

const MediaSection = styled(Box)(({ theme }) => ({
	flex: 1.5,
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	backgroundColor: "#000",
	position: "relative",
	overflow: "hidden",
	// Shimmer effect for USP
	"&::after": {
		content: '""',
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		height: "2px",
		background: `linear-gradient(90deg, transparent, ${theme.palette.primary.main}, transparent)`,
		backgroundSize: "200% 100%",
		animation: `${shimmerFlow} 3s linear infinite`,
		opacity: 0.6,
	},
}));

const InfoSection = styled(Box)(({ theme }) => ({
	flex: 1,
	maxWidth: 400,
	display: "flex",
	flexDirection: "column",
	backgroundColor: theme.palette.background.paper,
	borderLeft: `1px solid ${theme.palette.divider}`,
}));

const Header = styled(Box)(({ theme }) => ({
	padding: theme.spacing(2),
	borderBottom: `1px solid ${theme.palette.divider}`,
	display: "flex",
	alignItems: "center",
}));

const ScrollableContent = styled(Box)(({ theme }) => ({
	padding: theme.spacing(2),
	flex: 1,
	overflowY: "auto",
	"&::-webkit-scrollbar": { width: 4 },
	"&::-webkit-scrollbar-thumb": {
		backgroundColor: theme.palette.divider,
		borderRadius: 2,
	},
}));

const StyledMedia = styled("img")({
	maxWidth: "100%",
	maxHeight: "90vh",
	objectFit: "contain",
	animation: `${imageReveal} 0.4s ease-out`,
});

// ==================== COMPONENT ====================

const PostModal = ({ isOpen, onClose, item, isPost }) => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const contentType = isPost ? "post" : "reel";

	// ---------- Mobile: IG-style bottom sheet ----------
	if (isMobile) {
		return (
			<MobileBottomSheet
				open={isOpen}
				onClose={onClose}
				title="Post Details"
				fullHeight
				contentSx={{
					p: 0,
					display: "flex",
					flexDirection: "column",
					height: "100%",
				}}
			>
				{/* Media */}
				<Box
					sx={{
						position: "relative",
						width: "100%",
						bgcolor: "#000",
						aspectRatio: isPost ? "4 / 5" : "9 / 16",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						overflow: "hidden",
					}}
				>
					{isPost && item.image_url ? (
						<Box
							component="img"
							src={`${BACKEND_URL}${item.image_url}`}
							alt="Post"
							sx={{
								width: "100%",
								height: "100%",
								objectFit: "cover",
								animation: `${imageReveal} 0.4s ease-out`,
							}}
						/>
					) : (
						<Box
							component="video"
							src={`${BACKEND_URL}${item.video_url}`}
							controls
							playsInline
							muted
							sx={{
								width: "100%",
								height: "100%",
								objectFit: "cover",
							}}
						/>
					)}
				</Box>

				{/* Author row */}
				<Box
					sx={{
						px: 2,
						py: 1.5,
						display: "flex",
						alignItems: "center",
						gap: 1.5,
						borderBottom: (t) => `1px solid ${t.palette.divider}`,
					}}
				>
					<Avatar
						src={
							item.author.profile_picture
								? `${BACKEND_URL}${item.author.profile_picture}`
								: undefined
						}
						sx={{ width: 32, height: 32 }}
					>
						{item.author.username?.[0]?.toUpperCase()}
					</Avatar>
					<Link
						component={RouterLink}
						to={`/profile/${item.author.username}`}
						underline="none"
						color="text.primary"
						sx={{ fontWeight: 600, fontSize: "0.9rem" }}
					>
						{item.author.username}
					</Link>
				</Box>

				{/* Caption + comments */}
				<Box
					sx={{
						flex: 1,
						overflowY: "auto",
						px: 2,
						py: 1.5,
						display: "flex",
						flexDirection: "column",
						gap: 2,
					}}
				>
					{/* Caption */}
					<Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
						<Avatar
							src={
								item.author.profile_picture
									? `${BACKEND_URL}${item.author.profile_picture}`
									: undefined
							}
							sx={{ width: 28, height: 28 }}
						/>
						<Box>
							<Typography
								variant="body2"
								component="span"
								fontWeight={600}
								mr={1}
							>
								{item.author.username}
							</Typography>
							<Typography variant="body2" component="span">
								{item.caption}
							</Typography>
						</Box>
					</Box>

					{/* Comments */}
					<CommentSection
						contentId={item.id}
						type={contentType}
						initialCommentsCount={item.comments_count}
					/>
				</Box>
			</MobileBottomSheet>
		);
	}

	// ---------- Desktop: IG-like split view ----------
	return (
		<Dialog
			open={isOpen}
			onClose={onClose}
			maxWidth="xl"
			fullWidth
			PaperProps={{
				sx: {
					borderRadius: 3,
					overflow: "hidden",
					maxWidth: "1100px", // Instagram-like max-width
					m: 2,
					height: "85vh", // Fixed height for proper scroll
				},
			}}
		>
			<Box sx={{ display: "flex", height: "100%" }}>
				{/* Left: Media */}
				<MediaSection>
					{isPost && item.image_url ? (
						<StyledMedia src={`${BACKEND_URL}${item.image_url}`} alt="Post" />
					) : (
						<Box
							component="video"
							src={`${BACKEND_URL}${item.video_url}`}
							controls
							autoPlay
							muted
							sx={{ maxWidth: "100%", maxHeight: "100%" }}
						/>
					)}
				</MediaSection>

				{/* Right: Info */}
				<InfoSection>
					{/* Header */}
					<Header>
						<Avatar
							src={
								item.author.profile_picture
									? `${BACKEND_URL}${item.author.profile_picture}`
									: undefined
							}
							sx={{ width: 32, height: 32, mr: 1.5 }}
						>
							{item.author.username[0]}
						</Avatar>
						<Link
							component={RouterLink}
							to={`/profile/${item.author.username}`}
							underline="none"
							color="text.primary"
							fontWeight={600}
						>
							{item.author.username}
						</Link>
						<Box sx={{ flex: 1 }} />
						<IconButton onClick={onClose} size="small">
							<CloseIcon />
						</IconButton>
					</Header>

					{/* Caption & Comments Area */}
					<ScrollableContent>
						<Box sx={{ display: "flex", mb: 2 }}>
							<Avatar
								src={
									item.author.profile_picture
										? `${BACKEND_URL}${item.author.profile_picture}`
										: undefined
								}
								sx={{ width: 32, height: 32, mr: 1.5 }}
							/>
							<Box>
								<Typography
									variant="body2"
									component="span"
									fontWeight={600}
									mr={1}
								>
									{item.author.username}
								</Typography>
								<Typography variant="body2" component="span">
									{item.caption}
								</Typography>
							</Box>
						</Box>

						<CommentSection
							contentId={item.id}
							type={contentType}
							initialCommentsCount={item.comments_count}
						/>
					</ScrollableContent>

					{/* Footer/Actions Area placeholder (if you want extra metrics later) */}
					<Box
						sx={{
							p: 2,
							borderTop: (t) => `1px solid ${t.palette.divider}`,
						}}
					>
						<Typography variant="caption" color="text.secondary">
							{/* You can drop timestamp / analytics here later */}
						</Typography>
					</Box>
				</InfoSection>
			</Box>
		</Dialog>
	);
};

PostModal.propTypes = {
	isOpen: PropTypes.bool.isRequired,
	onClose: PropTypes.func.isRequired,
	item: PropTypes.object.isRequired,
	isPost: PropTypes.bool.isRequired,
};

export default PostModal;
