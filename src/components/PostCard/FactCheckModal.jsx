import {
	AutoAwesome as AIIcon,
	Close as CloseIcon,
	FormatQuote as FormatQuoteIcon,
	Link as LinkIcon,
	OpenInNew as OpenInNewIcon,
	TextDecrease as TextDecreaseIcon,
	TextIncrease as TextIncreaseIcon,
} from "@mui/icons-material";
import {
	alpha,
	Box,
	Chip,
	Dialog,
	DialogContent,
	DialogTitle,
	Divider,
	IconButton,
	Link,
	Tooltip,
	Typography,
	useMediaQuery,
	useTheme as useMuiTheme,
} from "@mui/material";
import PropTypes from "prop-types";
import { memo, useCallback, useMemo, useState } from "react";
import { MobileBottomSheet, mobileFactCheckStyles } from "../mobile";

// ==================== URL UTILITIES (Gemini Grounding Support) ====================

// Regex for detecting URLs in text (handles various formats)
const URL_REGEX = /(?:https?:\/\/)?(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&//=]*)/gi;

// Validate and normalize URL
const normalizeUrl = (url) => {
	if (!url || typeof url !== "string") return null;
	
	let normalized = url.trim();
	
	// Skip invalid/placeholder URLs
	if (
		normalized.length < 4 ||
		normalized === "#" ||
		normalized.startsWith("javascript:") ||
		normalized.startsWith("mailto:") ||
		normalized.startsWith("tel:")
	) {
		return null;
	}
	
	// Add protocol if missing
	if (!normalized.startsWith("http://") && !normalized.startsWith("https://")) {
		normalized = `https://${normalized}`;
	}
	
	// Validate URL structure
	try {
		const urlObj = new URL(normalized);
		// Must have valid hostname with TLD
		if (!urlObj.hostname.includes(".")) return null;
		return normalized;
	} catch {
		return null;
	}
};

// Extract URL from source object (handles Gemini grounding formats)
const extractSourceUrl = (source) => {
	if (!source || typeof source !== "object") return null;
	
	// Priority order for URL fields (Gemini uses 'uri', others use 'url')
	const urlFields = ["uri", "url", "link", "href", "web_uri", "source_url"];
	
	for (const field of urlFields) {
		const value = source[field];
		if (value) {
			const normalized = normalizeUrl(value);
			if (normalized) return normalized;
		}
		
		// Check nested 'web' object (Gemini groundingChunks format)
		if (source.web?.[field]) {
			const normalized = normalizeUrl(source.web[field]);
			if (normalized) return normalized;
		}
	}
	
	// Check for URL embedded in text fields
	const textFields = ["name", "title", "fallback_text", "snippet", "text", "description"];
	
	for (const field of textFields) {
		const text = source[field];
		if (text && typeof text === "string") {
			const matches = text.match(URL_REGEX);
			if (matches?.length) {
				const normalized = normalizeUrl(matches[0]);
				if (normalized) return normalized;
			}
		}
	}
	
	return null;
};

// Extract display name from source
const extractSourceName = (source) => {
	if (!source || typeof source !== "object") return "Source";
	
	// Priority: title > name > domain from URL
	const nameFields = ["title", "name", "display_name", "source_name"];
	
	for (const field of nameFields) {
		const value = source[field] || source.web?.[field];
		if (value && typeof value === "string") {
			// Clean up the name (remove URLs if present)
			const cleaned = value.replace(URL_REGEX, "").trim();
			if (cleaned.length > 2) return cleaned;
		}
	}
	
	// Fallback: extract domain from URL
	const url = extractSourceUrl(source);
	if (url) {
		try {
			const hostname = new URL(url).hostname.replace("www.", "");
			// Capitalize first letter of domain
			return hostname.charAt(0).toUpperCase() + hostname.slice(1);
		} catch {
			return "Source";
		}
	}
	
	return source.fallback_text || "Source";
};

// Process sources array from various Gemini response formats
const processGroundingSources = (sources) => {
	if (!sources || !Array.isArray(sources)) return [];
	
	return sources
		.map((source, index) => {
			const url = extractSourceUrl(source);
			const name = extractSourceName(source);
			
			return {
				id: index,
				name,
				url,
				hasValidUrl: !!url,
				// Preserve original for debugging
				_original: source,
			};
		})
		.filter((source) => source.name || source.url);
};

// ==================== FONT SCALE CONFIG (USP) ====================
const FONT_SCALES = [
	{ body: "0.875rem", h3: "1.125rem", height: 1.6 },
	{ body: "1rem", h3: "1.25rem", height: 1.7 },
	{ body: "1.125rem", h3: "1.5rem", height: 1.8 },
	{ body: "1.25rem", h3: "1.75rem", height: 1.9 },
];

// ==================== READER CONTROLS ====================
const ReaderControls = memo(({ fontLevel, onFontChange, themeColors }) => (
	<Box
		sx={{
			display: "flex",
			alignItems: "center",
			gap: 0.5,
			bgcolor: themeColors.paper,
			p: 0.5,
			borderRadius: "50px",
			border: `1.5px solid ${themeColors.border}`,
		}}
	>
		<Tooltip title="Smaller">
			<IconButton
				size="small"
				onClick={() => onFontChange(-1)}
				disabled={fontLevel === 0}
				sx={{
					color: themeColors.textSecondary,
					"&:hover": { bgcolor: themeColors.paperAlt },
					"&.Mui-disabled": { color: alpha(themeColors.textSecondary, 0.3) },
				}}
			>
				<TextDecreaseIcon fontSize="small" />
			</IconButton>
		</Tooltip>
		<Tooltip title="Larger">
			<IconButton
				size="small"
				onClick={() => onFontChange(1)}
				disabled={fontLevel === 3}
				sx={{
					color: themeColors.textSecondary,
					"&:hover": { bgcolor: themeColors.paperAlt },
					"&.Mui-disabled": { color: alpha(themeColors.textSecondary, 0.3) },
				}}
			>
				<TextIncreaseIcon fontSize="small" />
			</IconButton>
		</Tooltip>
	</Box>
));

ReaderControls.displayName = "ReaderControls";

// ==================== SOURCE CHIP COMPONENT ====================
const SourceChip = memo(({ source, themeColors, isMobile = false }) => {
	const { name, url, hasValidUrl } = source;

	// Clickable link version
	if (hasValidUrl) {
		return (
			<Link
				href={url}
				target="_blank"
				rel="noopener noreferrer"
				underline="none"
				sx={isMobile ? {
					...mobileFactCheckStyles.sourceItem,
					display: "flex",
					alignItems: "center",
					gap: 1,
					textDecoration: "none",
				} : {
					display: "inline-flex",
					alignItems: "center",
					gap: 0.5,
					px: 1.5,
					py: 0.75,
					borderRadius: "8px",
					bgcolor: themeColors.sourceBg,
					color: themeColors.accent,
					fontSize: "0.8125rem",
					fontFamily: "Inter, sans-serif",
					fontWeight: 600,
					border: `1.5px solid ${themeColors.sourceBorder}`,
					transition: "all 0.2s ease",
					cursor: "pointer",
					"&:hover": {
						bgcolor: themeColors.paperAlt,
						borderColor: themeColors.accent,
						transform: "translateY(-2px)",
						boxShadow: `0 4px 12px ${alpha(themeColors.accent, 0.2)}`,
					},
					"&:active": { transform: "translateY(0)" },
				}}
			>
				<LinkIcon sx={isMobile ? mobileFactCheckStyles.sourceIcon : { fontSize: 14 }} />
				<Box
					component="span"
					sx={isMobile ? mobileFactCheckStyles.sourceLink : {
						maxWidth: 200,
						overflow: "hidden",
						textOverflow: "ellipsis",
						whiteSpace: "nowrap",
					}}
				>
					{name}
				</Box>
				{isMobile ? (
					<OpenInNewIcon sx={mobileFactCheckStyles.sourceChevron} />
				) : (
					<OpenInNewIcon sx={{ fontSize: 12, opacity: 0.7, ml: 0.25 }} />
				)}
			</Link>
		);
	}

	// Non-clickable version (no valid URL)
	return (
		<Box
			sx={{
				display: "inline-flex",
				alignItems: "center",
				gap: 0.5,
				px: 1.5,
				py: 0.75,
				borderRadius: "8px",
				bgcolor: themeColors.paper,
				color: themeColors.text,
				fontSize: "0.8125rem",
				fontFamily: "Inter, sans-serif",
				fontWeight: 500,
				border: `1.5px solid ${themeColors.border}`,
				opacity: 0.8,
			}}
		>
			<Box
				component="span"
				sx={{
					maxWidth: 200,
					overflow: "hidden",
					textOverflow: "ellipsis",
					whiteSpace: "nowrap",
				}}
			>
				{name}
			</Box>
		</Box>
	);
});

SourceChip.displayName = "SourceChip";

// ==================== VERIFICATION RESULT ITEM ====================
const VerificationResult = memo(({ result, fontConfig, themeColors, muiTheme, isLast, isMobile = false }) => {
	const isMismatch = !result.verification;

	// Process sources with URL extraction
	const processedSources = useMemo(
		() => processGroundingSources(result.verification?.sources),
		[result.verification?.sources]
	);

	return (
		<Box 
			component="article" 
			sx={{ 
				mb: isLast ? 0 : (isMobile ? 3 : 8),
				...(isMobile && mobileFactCheckStyles.analysisSection)
			}}
		>
			{/* Claim Section */}
			<Box sx={{ mb: 3, position: "relative" }}>
				<FormatQuoteIcon
					sx={{
						fontSize: { xs: 28, sm: 40 },
						color: themeColors.accent,
						opacity: 0.2,
						position: "absolute",
						left: { xs: -10, sm: -20 },
						top: { xs: -8, sm: -15 },
					}}
				/>
				<Typography
					component="h3"
					sx={isMobile ? {
						...mobileFactCheckStyles.claimText,
						fontSize: fontConfig.h3,
					} : {
						fontSize: fontConfig.h3,
						fontWeight: 700,
						color: themeColors.text,
						lineHeight: 1.3,
						mb: 1,
						fontFamily: themeColors.fontFamily,
						pl: { xs: 2, sm: 0 },
					}}
				>
					{isMismatch ? "Context Mismatch Detected" : `Claim: ${result.claim?.claim}`}
				</Typography>

				{/* Tags */}
				<Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2, pl: { xs: 2, sm: 0 } }}>
					{!isMismatch && result.claim?.type && (
						<Chip
							label={result.claim.type.toUpperCase()}
							size="small"
							sx={{
								bgcolor: themeColors.sourceBg,
								color: themeColors.accent,
								fontWeight: 700,
								fontSize: "0.65rem",
								border: `1px solid ${themeColors.sourceBorder}`,
								letterSpacing: "0.05em",
							}}
						/>
					)}
					{result.severity && (
						<Chip
							label={`RISK: ${result.severity.toUpperCase()}`}
							size="small"
							sx={{
								fontWeight: 700,
								fontSize: "0.65rem",
								letterSpacing: "0.05em",
								bgcolor: result.severity === "high"
									? alpha(muiTheme.palette.error.main, 0.15)
									: alpha(muiTheme.palette.warning.main, 0.15),
								color: result.severity === "high"
									? muiTheme.palette.error.main
									: muiTheme.palette.warning.main,
								border: `1px solid ${
									result.severity === "high"
										? alpha(muiTheme.palette.error.main, 0.3)
										: alpha(muiTheme.palette.warning.main, 0.3)
								}`,
							}}
						/>
					)}
				</Box>
			</Box>

			{/* Analysis Body */}
			<Box
				sx={isMobile ? {
					...mobileFactCheckStyles.analysisCard,
					borderLeft: `3px solid ${isMismatch ? muiTheme.palette.error.main : muiTheme.palette.success.main}`,
				} : {
					pl: { xs: 2, sm: 3 },
					borderLeft: `3px solid ${isMismatch ? muiTheme.palette.error.main : muiTheme.palette.success.main}`,
				}}
			>
				{/* Key Finding */}
				<Box
					sx={isMobile ? {
						...mobileFactCheckStyles.verdictBox,
						className: isMismatch ? "verdict-false" : "verdict-true",
					} : {
						bgcolor: themeColors.paper,
						p: { xs: 2.5, sm: 3 },
						borderRadius: 3,
						mb: 3,
						border: `1px solid ${themeColors.border}`,
						position: "relative",
						overflow: "hidden",
						"&::before": {
							content: '""',
							position: "absolute",
							top: 0,
							left: 0,
							right: 0,
							height: 3,
							background: isMismatch
								? `linear-gradient(90deg, ${muiTheme.palette.error.main}, ${muiTheme.palette.error.light})`
								: `linear-gradient(90deg, ${muiTheme.palette.success.main}, ${muiTheme.palette.success.light})`,
						},
					}}
				>
					<Typography
						variant="subtitle2"
						sx={isMobile ? {
							...mobileFactCheckStyles.verdictLabel,
							color: isMismatch ? muiTheme.palette.error.main : muiTheme.palette.success.main,
						} : {
							color: isMismatch ? muiTheme.palette.error.main : muiTheme.palette.success.main,
							fontWeight: 700,
							letterSpacing: "0.08em",
							textTransform: "uppercase",
							mb: 1.5,
							fontFamily: "Inter, sans-serif",
							fontSize: { xs: "0.65rem", sm: "0.7rem" },
						}}
					>
						{isMismatch ? "⚠️ Issue Detected" : "✓ Key Finding"}
					</Typography>
					<Typography
						sx={isMobile ? {
							...mobileFactCheckStyles.analysisText,
							fontSize: fontConfig.body,
							lineHeight: fontConfig.height,
						} : {
							fontSize: fontConfig.body,
							fontWeight: 500,
							color: themeColors.text,
							lineHeight: fontConfig.height,
							fontFamily: themeColors.fontFamily,
						}}
					>
						{isMismatch
							? result.explanation
							: result.verification?.verified_info || result.verification?.explanation}
					</Typography>
				</Box>

				{/* Explanation */}
				{!isMismatch && result.verification?.explanation && (
					<Typography
						sx={{
							fontSize: fontConfig.body,
							color: themeColors.text,
							lineHeight: fontConfig.height,
							mb: 3,
							opacity: 0.9,
							fontFamily: themeColors.fontFamily,
						}}
					>
						{result.verification.explanation}
					</Typography>
				)}

				{/* Sources - with improved URL handling */}
				{!isMismatch && processedSources.length > 0 && (
					<Box sx={isMobile ? mobileFactCheckStyles.sourcesSection : { mt: 3, pt: 2.5, borderTop: `1px dashed ${themeColors.border}` }}>
						<Typography
							variant="caption"
							sx={isMobile ? mobileFactCheckStyles.sourcesSectionTitle : {
								color: themeColors.textSecondary,
								fontWeight: 700,
								textTransform: "uppercase",
								mb: 2,
								display: "flex",
								alignItems: "center",
								gap: 0.5,
								fontSize: "0.7rem",
								letterSpacing: "0.1em",
							}}
						>
							<LinkIcon sx={isMobile ? mobileFactCheckStyles.sourceIcon : { fontSize: 14 }} />
							Sources ({processedSources.filter(s => s.hasValidUrl).length} clickable)
						</Typography>
						<Box sx={isMobile ? mobileFactCheckStyles.sourcesList : { display: "flex", flexWrap: "wrap", gap: 1.5 }}>
							{processedSources.map((source) => (
								<SourceChip 
									key={source.id} 
									source={source} 
									themeColors={themeColors}
									isMobile={isMobile}
								/>
							))}
						</Box>
					</Box>
				)}
			</Box>

			{!isLast && (
				<Divider sx={{ mt: { xs: 4, sm: 6 }, borderColor: themeColors.border }} />
			)}
		</Box>
	);
});

VerificationResult.displayName = "VerificationResult";

// ==================== MAIN COMPONENT ====================
const FactCheckModal = ({ isOpen, onClose, factCheck, renderVerificationBadge }) => {
	const muiTheme = useMuiTheme();
	const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));
	const [fontLevel, setFontLevel] = useState(1);

	const fontConfig = useMemo(() => FONT_SCALES[fontLevel], [fontLevel]);

	// Theme colors mapping
	const themeColors = useMemo(() => ({
		bg: muiTheme.palette.background.paper,
		paper: muiTheme.palette.background.default,
		paperAlt: alpha(muiTheme.palette.action.hover, 0.1),
		text: muiTheme.palette.text.primary,
		textSecondary: muiTheme.palette.text.secondary,
		accent: muiTheme.palette.primary.main,
		accentSecondary: muiTheme.palette.secondary.main,
		border: muiTheme.palette.divider,
		quoteBg: alpha(muiTheme.palette.primary.main, 0.06),
		sourceBg: alpha(muiTheme.palette.primary.main, 0.08),
		sourceBorder: alpha(muiTheme.palette.primary.main, 0.2),
		fontFamily: '"Georgia", "Times New Roman", serif',
	}), [muiTheme]);

	const handleFontChange = useCallback((delta) => {
		setFontLevel((prev) => Math.min(Math.max(prev + delta, 0), 3));
	}, []);

	// Format verification date
	const formattedDate = useMemo(() => {
		if (!factCheck?.verified_at) return "N/A";
		const normalizedTimestamp = factCheck.verified_at.endsWith("Z")
			? factCheck.verified_at
			: factCheck.verified_at.includes("T")
				? `${factCheck.verified_at}Z`
				: factCheck.verified_at;
		const date = new Date(normalizedTimestamp);
		if (Number.isNaN(date.getTime())) return "N/A";
		return date.toLocaleDateString(undefined, {
			weekday: "long",
			year: "numeric",
			month: "long",
			day: "numeric",
		});
	}, [factCheck?.verified_at]);

	// Main Content
	const FactCheckContent = () => (
		<Box sx={{ bgcolor: themeColors.bg, color: themeColors.text, minHeight: "100%" }}>
			{factCheck ? (
				<Box sx={{ 
					maxWidth: 720, 
					mx: "auto", 
					px: isMobile ? 2 : 3, 
					py: isMobile ? 2.5 : 5 
				}}>
					{/* Verdict Banner */}
					<Box sx={{ mb: { xs: 4, sm: 6 }, textAlign: "center" }}>
						<Box sx={{ display: "inline-flex", mb: 2 }}>
							{renderVerificationBadge(factCheck.status || "unverified")}
						</Box>
						{factCheck.verified_at && (
							<Typography
								variant="body2"
								sx={{
									color: themeColors.textSecondary,
									mt: 2,
									fontFamily: "Inter, sans-serif",
									fontSize: { xs: "0.75rem", sm: "0.875rem" },
								}}
							>
								Verified on {formattedDate}
							</Typography>
						)}
					</Box>

					{/* Verification Results */}
					{factCheck.verification_results?.map((result, idx) => (
						<VerificationResult
							key={idx}
							result={result}
							fontConfig={fontConfig}
							themeColors={themeColors}
							muiTheme={muiTheme}
							isLast={idx === factCheck.verification_results.length - 1}
							isMobile={isMobile}
						/>
					))}
				</Box>
			) : (
				<Box sx={{ height: "50vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
					<Typography sx={{ color: themeColors.textSecondary }}>
						Loading verification data...
					</Typography>
				</Box>
			)}
		</Box>
	);

	// Mobile: Bottom Sheet
	if (isMobile) {
		return (
			<MobileBottomSheet
				open={isOpen}
				onClose={onClose}
				title="Fact-Check"
				titleIcon={<AIIcon sx={mobileFactCheckStyles.headerIcon} />}
				fullHeight
				showCloseButton={false}
				showHeader={false}
				nested={true} // Higher z-index for nested modal
				paperSx={{
					bgcolor: themeColors.bg,
					transition: "background-color 0.3s ease",
					"&::before": {
						background: `linear-gradient(90deg, ${themeColors.accent}, ${themeColors.accentSecondary}, ${themeColors.accent}) !important`,
					},
				}}
				contentSx={{ p: 0, display: "flex", flexDirection: "column" }}
			>
				<Box sx={mobileFactCheckStyles.header}>
					<Typography sx={mobileFactCheckStyles.headerTitle}>
						<AIIcon sx={mobileFactCheckStyles.headerIcon} />
						Fact-Check Report
					</Typography>
					<ReaderControls
						fontLevel={fontLevel}
						onFontChange={handleFontChange}
						themeColors={themeColors}
					/>
				</Box>
				<Box sx={mobileFactCheckStyles.content}>
					<FactCheckContent />
				</Box>
			</MobileBottomSheet>
		);
	}

	// Desktop: Dialog
	return (
		<Dialog
			open={isOpen}
			onClose={onClose}
			maxWidth="md"
			fullWidth
			PaperProps={{
				elevation: 0,
				sx: {
					bgcolor: themeColors.bg,
					color: themeColors.text,
					transition: "background-color 0.3s ease, color 0.3s ease",
					backgroundImage: "none",
					borderRadius: 3,
				},
			}}
			sx={{
				backdropFilter: "blur(8px)",
				"& .MuiBackdrop-root": { bgcolor: "rgba(0,0,0,0.7)" },
			}}
		>
			<DialogTitle
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					py: 2,
					px: 4,
					borderBottom: `1px solid ${themeColors.border}`,
					bgcolor: themeColors.bg,
					position: "sticky",
					top: 0,
					zIndex: 10,
				}}
			>
				<Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
					<Typography
						variant="h6"
						sx={{
							fontWeight: 800,
							letterSpacing: "-0.02em",
							display: "flex",
							alignItems: "center",
							gap: 1,
						}}
					>
						<AIIcon sx={{ color: themeColors.accent }} />
						Fact-Check Report
					</Typography>
				</Box>

				<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
					<ReaderControls
						fontLevel={fontLevel}
						onFontChange={handleFontChange}
						themeColors={themeColors}
					/>
					<Box sx={{ width: 1, height: 24, bgcolor: themeColors.border, mx: 0.5 }} />
					<IconButton size="small" onClick={onClose} sx={{ color: themeColors.text }}>
						<CloseIcon fontSize="small" />
					</IconButton>
				</Box>
			</DialogTitle>

			<DialogContent sx={{ p: 0 }}>
				<FactCheckContent />
			</DialogContent>
		</Dialog>
	);
};

FactCheckModal.propTypes = {
	isOpen: PropTypes.bool.isRequired,
	onClose: PropTypes.func.isRequired,
	factCheck: PropTypes.object,
	renderVerificationBadge: PropTypes.func.isRequired,
};

export default memo(FactCheckModal);