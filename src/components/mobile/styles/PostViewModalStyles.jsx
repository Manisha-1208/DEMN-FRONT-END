/**
 * Mobile-specific styles for PostViewModal component
 * Used when rendering post/reel view inside MobileBottomSheet
 * Clean and focused design for viewing media content
 */

import { alpha } from "@mui/material";
import { mobileTypography } from "./typography";

export const mobilePostViewModalStyles = {
	// Media container - Full width media display
	mediaContainer: {
		position: "relative",
		width: "100%",
		minHeight: "50vh",
		maxHeight: "60vh",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		overflow: "hidden",
		bgcolor: (theme) =>
			theme.palette.mode === "dark" ? "background.default" : "background.paper",
	},

	// Media element (image/video)
	media: {
		maxWidth: "100%",
		maxHeight: "100%",
		objectFit: "contain",
	},

	// Post info container
	infoContainer: {
		p: 3,
		flex: 1,
	},

	// Author section - Clickable profile link
	authorSection: {
		display: "flex",
		alignItems: "center",
		gap: 1.5,
		mb: 2,
		p: 1.5,
		borderRadius: 2,
		bgcolor: (theme) =>
			theme.palette.mode === "dark"
				? alpha(theme.palette.background.default, 0.6)
				: alpha("#fff", 0.8),
		border: (theme) => `1px solid ${alpha(theme.palette.divider, 0.3)}`,
		textDecoration: "none",
		transition: "all 0.2s ease",
		"&:hover": {
			bgcolor: (theme) =>
				theme.palette.mode === "dark"
					? alpha(theme.palette.background.default, 0.8)
					: alpha("#fff", 1),
			borderColor: (theme) => alpha(theme.palette.primary.main, 0.3),
		},
	},

	// Author avatar
	authorAvatar: {
		width: 44,
		height: 44,
		border: (theme) => `2px solid ${theme.palette.primary.main}`,
		bgcolor: "primary.main",
		color: "white",
		fontSize: "1.1rem",
		fontWeight: 700,
	},

	// Author info container
	authorInfo: {
		flex: 1,
	},

	// Author username
	authorUsername: {
		fontWeight: 700,
		color: "text.primary",
		fontSize: "0.9375rem",
		letterSpacing: "-0.01em",
	},

	// View profile text
	viewProfileText: {
		color: "text.secondary",
		fontSize: "0.75rem",
	},

	// Caption container
	captionContainer: {
		p: 2,
		borderRadius: 2,
		bgcolor: (theme) =>
			theme.palette.mode === "dark"
				? "rgba(255,255,255,0.05)"
				: "rgba(0,0,0,0.02)",
		border: (theme) => `1px solid ${alpha(theme.palette.divider, 0.2)}`,
		mt: 2,
	},

	// Caption text
	captionText: {
		fontSize: "0.9375rem",
		lineHeight: 1.7,
		color: "text.primary",
		wordBreak: "break-word",
	},

	// Username in caption (gradient text)
	captionUsername: {
		fontWeight: 700,
		background: (theme) =>
			`linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
		WebkitBackgroundClip: "text",
		WebkitTextFillColor: "transparent",
		backgroundClip: "text",
	},
};

