import {
	alpha,
	Box,
	Grid,
	Skeleton,
	Stack,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import { memo } from "react";

// =============================================================================
// SKELETON POST CARD
// =============================================================================
const SkeletonPostCard = memo(({ index = 0 }) => (
	<Box
		sx={{
			bgcolor: "background.paper",
			borderRadius: { xs: 0, sm: 2 },
			overflow: "hidden",
			border: (theme) => ({
				xs: "none",
				sm: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
			}),
		}}
	>
		<Box
			sx={{
				display: "flex",
				alignItems: "center",
				gap: 1.5,
				p: { xs: 1.5, sm: 2 },
			}}
		>
			<Skeleton variant="circular" width={40} height={40} animation="wave" />
			<Box sx={{ flex: 1 }}>
				<Skeleton variant="text" width={120} height={20} animation="wave" />
				<Skeleton variant="text" width={80} height={16} animation="wave" />
			</Box>
			<Skeleton variant="circular" width={24} height={24} animation="wave" />
		</Box>
		<Skeleton
			variant="rectangular"
			animation="wave"
			sx={{
				width: "100%",
				aspectRatio:
					index % 3 === 1 ? "4 / 5" : index % 3 === 2 ? "16 / 9" : "1 / 1",
			}}
		/>
		<Box sx={{ p: { xs: 1.5, sm: 2 } }}>
			<Stack direction="row" spacing={2} sx={{ mb: 1.5 }}>
				{[0, 1, 2].map((i) => (
					<Skeleton
						key={i}
						variant="circular"
						width={28}
						height={28}
						animation="wave"
					/>
				))}
				<Box sx={{ flex: 1 }} />
				<Skeleton variant="circular" width={28} height={28} animation="wave" />
			</Stack>
			<Skeleton
				variant="text"
				width={80}
				height={18}
				animation="wave"
				sx={{ mb: 0.5 }}
			/>
			<Skeleton variant="text" width="90%" height={18} animation="wave" />
			<Skeleton variant="text" width="60%" height={18} animation="wave" />
			<Skeleton
				variant="text"
				width={100}
				height={16}
				animation="wave"
				sx={{ mt: 1 }}
			/>
		</Box>
	</Box>
));
SkeletonPostCard.displayName = "SkeletonPostCard";

// =============================================================================
// SKELETON SIDEBAR (Feed - Desktop)
// =============================================================================
const SkeletonSidebar = memo(() => (
	<Box
		component="aside"
		sx={{
			display: { xs: "none", lg: "block" },
			position: "sticky",
			top: 90,
			pt: 3,
		}}
	>
		<Box
			sx={{
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				mb: 2.5,
			}}
		>
			<Skeleton variant="text" width={140} height={24} animation="wave" />
			<Skeleton variant="text" width={50} height={20} animation="wave" />
		</Box>
		<Stack spacing={2}>
			{[0, 1, 2, 3, 4].map((i) => (
				<Box
					key={i}
					sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1, mx: -1 }}
				>
					<Skeleton
						variant="circular"
						width={48}
						height={48}
						animation="wave"
					/>
					<Box sx={{ flex: 1 }}>
						<Skeleton variant="text" width={100} height={18} animation="wave" />
						<Skeleton variant="text" width={70} height={14} animation="wave" />
					</Box>
					<Skeleton
						variant="rounded"
						width={52}
						height={28}
						animation="wave"
						sx={{ borderRadius: 2 }}
					/>
				</Box>
			))}
		</Stack>
		<Box sx={{ mt: 2 }}>
			<Skeleton
				variant="text"
				width={100}
				height={16}
				animation="wave"
				sx={{ mb: 1.5 }}
			/>
			<Stack direction="row" spacing={2} justifyContent="space-around">
				{[0, 1, 2].map((i) => (
					<Box key={i} sx={{ textAlign: "center" }}>
						<Skeleton
							variant="text"
							width={40}
							height={28}
							animation="wave"
							sx={{ mx: "auto" }}
						/>
						<Skeleton variant="text" width={50} height={14} animation="wave" />
					</Box>
				))}
			</Stack>
		</Box>
		<Box
			sx={{
				mt: 3,
				pt: 2,
				borderTop: (theme) => `1px solid ${alpha(theme.palette.divider, 0.3)}`,
			}}
		>
			<Skeleton
				variant="text"
				width={180}
				height={14}
				animation="wave"
				sx={{ mb: 1 }}
			/>
			<Stack direction="row" spacing={2}>
				{[0, 1, 2].map((i) => (
					<Skeleton
						key={i}
						variant="text"
						width={40}
						height={12}
						animation="wave"
					/>
				))}
			</Stack>
		</Box>
	</Box>
));
SkeletonSidebar.displayName = "SkeletonSidebar";

// =============================================================================
// SKELETON FEED HEADER (Desktop)
// =============================================================================
const SkeletonFeedHeader = memo(() => (
	<Box
		sx={{
			display: { xs: "none", sm: "flex" },
			alignItems: "center",
			justifyContent: "space-between",
			mb: 1.5,
			pb: 1,
			borderBottom: (theme) => `1px solid ${alpha(theme.palette.divider, 0.5)}`,
		}}
	>
		<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
			<Skeleton
				variant="rounded"
				width={32}
				height={32}
				animation="wave"
				sx={{ borderRadius: 1.5 }}
			/>
			<Box>
				<Skeleton variant="text" width={90} height={22} animation="wave" />
				<Skeleton variant="text" width={110} height={14} animation="wave" />
			</Box>
		</Box>
		<Skeleton variant="circular" width={32} height={32} animation="wave" />
	</Box>
));
SkeletonFeedHeader.displayName = "SkeletonFeedHeader";

// =============================================================================
// SKELETON FEED
// =============================================================================
export const SkeletonFeed = memo(() => {
	const theme = useTheme();
	const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

	return (
		<Box
			sx={{
				width: "100%",
				minHeight: "100vh",
				p: { xs: 0, sm: 1, md: 1.5 },
				position: "relative",
			}}
		>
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
					maxWidth: 1100,
					mx: "auto",
					display: { xs: "flex", lg: "grid" },
					flexDirection: "column",
					gridTemplateColumns: { lg: "minmax(0, 470px) 300px" },
					gap: { xs: 0, sm: 2, lg: 4 },
					alignItems: "start",
					justifyContent: "center",
					position: "relative",
					zIndex: 1,
				}}
			>
				<Box
					component="section"
					sx={{ width: "100%", maxWidth: { xs: "100%", sm: 470 }, mx: "auto" }}
				>
					<SkeletonFeedHeader />
					<Box
						sx={{
							display: "flex",
							flexDirection: "column",
							gap: { xs: 0, sm: 1.5 },
						}}
					>
						{[0, 1, 2, 3].map((i) => (
							<SkeletonPostCard key={i} index={i} />
						))}
					</Box>
				</Box>
				{isDesktop && <SkeletonSidebar />}
			</Box>
		</Box>
	);
});
SkeletonFeed.displayName = "SkeletonFeed";

// =============================================================================
// SKELETON EXPLORE
// =============================================================================
export const SkeletonExplore = memo(() => (
	<Box sx={{ width: "100%", minHeight: "100vh", pb: { xs: 10, sm: 4 } }}>
		<Box
			sx={{ pt: { xs: 2, sm: 3 }, px: { xs: 2, sm: 3 }, pb: { xs: 1, sm: 2 } }}
		>
			<Box
				sx={{
					display: { xs: "none", sm: "flex" },
					alignItems: "center",
					gap: 1.5,
					mb: 2,
				}}
			>
				<Skeleton
					animation="wave"
					variant="rounded"
					width={36}
					height={36}
					sx={{ borderRadius: 2 }}
				/>
				<Skeleton animation="wave" variant="text" width={100} height={32} />
			</Box>
			<Box sx={{ maxWidth: 600, mx: "auto", mb: 1.5 }}>
				<Skeleton
					animation="wave"
					variant="rounded"
					sx={{ height: { xs: 40, sm: 48 }, borderRadius: "9999px" }}
				/>
			</Box>
			<Box
				sx={{
					display: "flex",
					justifyContent: "center",
					minHeight: { xs: 40, sm: 48 },
				}}
			>
				{[0, 1].map((i) => (
					<Box
						key={i}
						sx={{
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							minWidth: { xs: 100, sm: 140 },
							minHeight: { xs: 40, sm: 48 },
							borderBottom: i === 0 ? 3 : 0,
							borderColor: i === 0 ? "primary.main" : "transparent",
						}}
					>
						<Skeleton animation="wave" variant="text" width={70} height={24} />
					</Box>
				))}
			</Box>
		</Box>
		<Box sx={{ px: { xs: 0, sm: 2, md: 3 } }}>
			<Box
				sx={{
					display: "grid",
					gridTemplateColumns: "repeat(3, 1fr)",
					gap: { xs: "1px", sm: "2px", md: "3px" },
					maxWidth: 935,
					mx: "auto",
				}}
			>
				{Array.from({ length: 15 }).map((_, i) => (
					<Box
						key={i}
						sx={{
							position: "relative",
							aspectRatio: "1 / 1",
							width: "100%",
							overflow: "hidden",
						}}
					>
						<Skeleton
							variant="rectangular"
							animation="wave"
							sx={{
								position: "absolute",
								inset: 0,
								width: "100%",
								height: "100%",
							}}
						/>
					</Box>
				))}
			</Box>
		</Box>
	</Box>
));
SkeletonExplore.displayName = "SkeletonExplore";

// =============================================================================
// SKELETON ANALYTICS DASHBOARD
// =============================================================================
export const SkeletonAnalyticsDashboard = memo(() => (
	<Box sx={{ width: "100%" }}>
		<Box
			sx={{
				p: { xs: 2.5, sm: 3, md: 4 },
				borderRadius: { xs: 3, md: 4 },
				bgcolor: "background.paper",
				mb: { xs: 2, sm: 3 },
				border: 1,
				borderColor: "divider",
			}}
		>
			<Stack
				direction={{ xs: "column", sm: "row" }}
				spacing={2}
				alignItems={{ sm: "center" }}
				justifyContent="space-between"
			>
				<Stack direction="row" spacing={2} alignItems="center">
					<Skeleton
						variant="rounded"
						width={56}
						height={56}
						sx={{ borderRadius: 3 }}
					/>
					<Box>
						<Skeleton variant="text" width={180} height={32} />
						<Skeleton variant="text" width={140} height={20} />
					</Box>
				</Stack>
				<Skeleton
					variant="rounded"
					width={120}
					height={36}
					sx={{ borderRadius: 2 }}
				/>
			</Stack>
		</Box>
		<Box
			sx={{ display: "flex", gap: 1, mb: { xs: 2, sm: 3 }, flexWrap: "wrap" }}
		>
			{[1, 2, 3, 4].map((i) => (
				<Skeleton
					key={i}
					variant="rounded"
					width={90}
					height={40}
					sx={{ borderRadius: 2 }}
				/>
			))}
		</Box>
		<Grid
			container
			spacing={{ xs: 1.5, sm: 2, md: 2.5 }}
			sx={{ mb: 4 }}
			justifyContent="center"
		>
			{Array.from({ length: 6 }).map((_, i) => (
				<Grid item xs={6} sm={4} md={2} key={i}>
					<Box
						sx={{
							height: "100%",
							borderRadius: 4,
							bgcolor: "background.paper",
							border: 1,
							borderColor: "divider",
							p: { xs: 2, md: 2.5 },
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							textAlign: "center",
						}}
					>
						<Skeleton
							variant="rounded"
							width={44}
							height={44}
							sx={{ mb: 1.5, borderRadius: 3 }}
						/>
						<Skeleton variant="text" width="80%" height={32} sx={{ mb: 0.5 }} />
						<Skeleton variant="text" width="60%" height={16} />
					</Box>
				</Grid>
			))}
		</Grid>
		<Box
			sx={{
				display: "grid",
				gridTemplateColumns: { xs: "1fr", lg: "1.2fr 1fr" },
				gap: { xs: 2, sm: 3 },
				mb: { xs: 2, sm: 3 },
			}}
		>
			<Box
				sx={{
					p: { xs: 2, sm: 3 },
					borderRadius: { xs: 3, md: 4 },
					bgcolor: "background.paper",
					border: 1,
					borderColor: "divider",
					minHeight: { xs: 400, md: 450 },
				}}
			>
				<Stack direction="row" spacing={2} alignItems="center" mb={3}>
					<Skeleton
						variant="rounded"
						width={48}
						height={48}
						sx={{ borderRadius: 3 }}
					/>
					<Box flex={1}>
						<Skeleton variant="text" width="50%" height={28} />
						<Skeleton variant="text" width="35%" height={18} />
					</Box>
				</Stack>
				<Skeleton
					variant="rounded"
					width="100%"
					height={300}
					sx={{ borderRadius: 2 }}
				/>
			</Box>
			<Box
				sx={{
					p: { xs: 2, sm: 3 },
					borderRadius: { xs: 3, md: 4 },
					bgcolor: "background.paper",
					border: 1,
					borderColor: "divider",
					minHeight: { xs: 400, md: 450 },
				}}
			>
				<Stack direction="row" spacing={2} alignItems="center" mb={3}>
					<Skeleton
						variant="rounded"
						width={48}
						height={48}
						sx={{ borderRadius: 3 }}
					/>
					<Box flex={1}>
						<Skeleton variant="text" width="60%" height={28} />
						<Skeleton variant="text" width="40%" height={18} />
					</Box>
				</Stack>
				<Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
					<Skeleton variant="circular" width={200} height={200} />
				</Box>
				<Stack spacing={1}>
					{[1, 2, 3, 4].map((i) => (
						<Stack key={i} direction="row" spacing={1} alignItems="center">
							<Skeleton variant="circular" width={12} height={12} />
							<Skeleton variant="text" width="30%" height={18} />
							<Box flex={1} />
							<Skeleton variant="text" width={40} height={18} />
						</Stack>
					))}
				</Stack>
			</Box>
		</Box>
	</Box>
));
SkeletonAnalyticsDashboard.displayName = "SkeletonAnalyticsDashboard";

// =============================================================================
// SKELETON FACT CHECK DASHBOARD
// =============================================================================
export const SkeletonFactCheckDashboard = memo(() => (
	<Box sx={{ width: "100%" }}>
		<Box
			sx={{
				p: { xs: 2.5, sm: 3, md: 4 },
				borderRadius: { xs: 3, md: 4 },
				bgcolor: "background.paper",
				mb: 3,
				border: 1,
				borderColor: "divider",
			}}
		>
			<Stack
				direction={{ xs: "column", sm: "row" }}
				spacing={2}
				alignItems={{ sm: "center" }}
				justifyContent="space-between"
			>
				<Stack direction="row" spacing={2} alignItems="center">
					<Skeleton
						variant="rounded"
						width={48}
						height={48}
						sx={{ borderRadius: 3 }}
					/>
					<Box>
						<Skeleton variant="text" width={180} height={32} />
						<Skeleton variant="text" width={220} height={20} />
					</Box>
				</Stack>
				<Stack direction="row" spacing={1}>
					<Skeleton
						variant="rounded"
						width={100}
						height={36}
						sx={{ borderRadius: 2 }}
					/>
					<Skeleton
						variant="rounded"
						width={100}
						height={36}
						sx={{ borderRadius: 2 }}
					/>
				</Stack>
			</Stack>
		</Box>
		<Box
			sx={{
				p: { xs: 2.5, sm: 3, md: 4 },
				borderRadius: { xs: 3, md: 4 },
				bgcolor: "background.paper",
				mb: 3,
				border: 1,
				borderColor: "divider",
			}}
		>
			<Stack direction="row" spacing={2} alignItems="center" mb={3}>
				<Skeleton
					variant="rounded"
					width={44}
					height={44}
					sx={{ borderRadius: 3 }}
				/>
				<Skeleton variant="text" width={200} height={28} />
			</Stack>
			<Stack spacing={2}>
				<Skeleton variant="text" width="100%" height={20} />
				<Skeleton variant="text" width="100%" height={20} />
				<Skeleton variant="text" width="85%" height={20} />
			</Stack>
		</Box>
		<Box
			sx={{
				display: "grid",
				gridTemplateColumns: { xs: "1fr", md: "380px 1fr", lg: "420px 1fr" },
				gap: { xs: 2, sm: 3 },
				alignItems: "start",
			}}
		>
			<Box
				sx={{
					position: { md: "sticky" },
					top: { md: 100 },
					p: { xs: 2, sm: 3 },
					borderRadius: { xs: 3, md: 4 },
					bgcolor: "background.paper",
					border: 1,
					borderColor: "divider",
				}}
			>
				<Stack direction="row" spacing={2} alignItems="center" mb={3}>
					<Skeleton
						variant="rounded"
						width={44}
						height={44}
						sx={{ borderRadius: 3 }}
					/>
					<Skeleton variant="text" width={140} height={28} />
				</Stack>
				<Skeleton
					variant="rounded"
					width="100%"
					height={200}
					sx={{ borderRadius: 3, mb: 2 }}
				/>
				<Skeleton variant="text" width="100%" height={20} />
				<Skeleton variant="text" width="60%" height={20} />
			</Box>
			<Stack spacing={3}>
				<Box
					sx={{
						p: { xs: 2, sm: 3 },
						borderRadius: { xs: 3, md: 4 },
						bgcolor: "background.paper",
						border: 1,
						borderColor: "divider",
					}}
				>
					<Stack direction="row" spacing={2} alignItems="center" mb={3}>
						<Skeleton
							variant="rounded"
							width={44}
							height={44}
							sx={{ borderRadius: 3 }}
						/>
						<Skeleton variant="text" width={180} height={28} />
					</Stack>
					<Stack spacing={2}>
						{[1, 2, 3].map((i) => (
							<Box
								key={i}
								sx={{
									p: 2,
									borderRadius: 2,
									border: 1,
									borderColor: "divider",
								}}
							>
								<Stack direction="row" spacing={2} alignItems="flex-start">
									<Skeleton variant="circular" width={24} height={24} />
									<Box flex={1}>
										<Skeleton variant="text" width="90%" height={20} />
										<Skeleton
											variant="text"
											width="70%"
											height={16}
											sx={{ mt: 1 }}
										/>
									</Box>
									<Skeleton
										variant="rounded"
										width={70}
										height={24}
										sx={{ borderRadius: 99 }}
									/>
								</Stack>
							</Box>
						))}
					</Stack>
				</Box>
			</Stack>
		</Box>
	</Box>
));
SkeletonFactCheckDashboard.displayName = "SkeletonFactCheckDashboard";

// =============================================================================
// SKELETON PROFILE
// =============================================================================
export const SkeletonProfile = memo(() => (
	<Box sx={{ maxWidth: 1200, margin: "0 auto", padding: { xs: 2, sm: 3 } }}>
		<Box
			sx={{
				position: "relative",
				borderRadius: { xs: 3, sm: 4 },
				overflow: "hidden",
				marginBottom: { xs: 1.5, sm: 2 },
			}}
		>
			<Box
				sx={{
					position: "absolute",
					top: 0,
					left: 0,
					right: 0,
					height: { xs: 100, sm: 140 },
					bgcolor: "action.hover",
				}}
			/>
			<Box
				sx={{
					position: "relative",
					zIndex: 1,
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					paddingTop: { xs: 5, sm: 7 },
					paddingBottom: { xs: 1.5, sm: 3 },
					paddingX: { xs: 1.5, sm: 3 },
				}}
			>
				<Box sx={{ position: "relative", marginBottom: 2 }}>
					<Skeleton
						variant="circular"
						sx={{ width: { xs: 84, sm: 94 }, height: { xs: 84, sm: 94 } }}
					/>
				</Box>
				<Stack
					direction="row"
					spacing={1}
					alignItems="center"
					justifyContent="center"
					sx={{ mb: 1.5 }}
				>
					<Skeleton variant="text" width={140} height={32} />
					<Skeleton variant="circular" width={20} height={20} />
				</Stack>
				<Stack
					direction="row"
					spacing={{ xs: 3, sm: 4 }}
					sx={{ mb: 2, justifyContent: "center" }}
				>
					{["Posts", "Followers", "Following"].map((stat) => (
						<Box key={stat} sx={{ textAlign: "center" }}>
							<Skeleton
								variant="text"
								width={40}
								height={24}
								sx={{ mx: "auto" }}
							/>
							<Skeleton
								variant="text"
								width={60}
								height={16}
								sx={{ mx: "auto" }}
							/>
						</Box>
					))}
				</Stack>
				<Skeleton
					variant="text"
					width={120}
					height={22}
					sx={{ mb: 0.5, mx: "auto" }}
				/>
				<Skeleton
					variant="text"
					width="60%"
					height={18}
					sx={{ mb: 0.5, mx: "auto" }}
				/>
				<Skeleton
					variant="text"
					width="45%"
					height={18}
					sx={{ mb: 2.5, mx: "auto" }}
				/>
				<Stack direction="row" spacing={1.5} sx={{ justifyContent: "center" }}>
					<Skeleton
						variant="rounded"
						width={110}
						height={40}
						sx={{ borderRadius: "9999px" }}
					/>
					<Skeleton
						variant="rounded"
						width={110}
						height={40}
						sx={{ borderRadius: "9999px" }}
					/>
				</Stack>
			</Box>
		</Box>
		<Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
			<Stack direction="row" spacing={0} justifyContent="center">
				<Box
					sx={{ px: 4, py: 1.5, borderBottom: 2, borderColor: "primary.main" }}
				>
					<Skeleton variant="text" width={60} height={24} />
				</Box>
				<Box sx={{ px: 4, py: 1.5 }}>
					<Skeleton variant="text" width={60} height={24} />
				</Box>
			</Stack>
		</Box>
		<Box
			sx={{
				width: "100%",
				maxWidth: { xs: "100%", sm: 520 },
				margin: "0 auto",
				marginTop: { xs: 1, sm: 2 },
				marginBottom: { xs: 1.5, sm: 2 },
			}}
		>
			<Skeleton variant="rounded" height={40} sx={{ borderRadius: "9999px" }} />
		</Box>
		<Box
			sx={{
				display: "grid",
				gridTemplateColumns: {
					xs: "1fr",
					sm: "repeat(2, 1fr)",
					md: "repeat(3, 1fr)",
				},
				gap: { xs: 2, sm: 2.5, md: 3 },
				width: "100%",
				mt: { xs: 1.5, sm: 2 },
			}}
		>
			{Array.from({ length: 9 }).map((_, i) => (
				<Box
					key={i}
					sx={{
						maxWidth: { xs: 500, sm: "none" },
						mx: { xs: "auto", sm: 0 },
						width: "100%",
					}}
				>
					<SkeletonPostCard index={i} />
				</Box>
			))}
		</Box>
	</Box>
));
SkeletonProfile.displayName = "SkeletonProfile";

// =============================================================================
// SKELETON REELS
// =============================================================================
export const SkeletonReels = memo(() => (
	<Box
		sx={{
			width: "100%",
			height: "100vh",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			bgcolor: "background.default",
		}}
	>
		<Box
			sx={{
				width: { xs: "100%", sm: 400 },
				maxWidth: 400,
				aspectRatio: "9/16",
				position: "relative",
			}}
		>
			<Skeleton
				variant="rectangular"
				width="100%"
				height="100%"
				sx={{ borderRadius: { xs: 0, sm: 3 } }}
			/>
			<Box sx={{ position: "absolute", right: 12, bottom: 100 }}>
				<Stack spacing={2}>
					{[1, 2, 3, 4].map((i) => (
						<Skeleton key={i} variant="circular" width={44} height={44} />
					))}
				</Stack>
			</Box>
			<Box sx={{ position: "absolute", left: 12, bottom: 24, right: 80 }}>
				<Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
					<Skeleton variant="circular" width={36} height={36} />
					<Skeleton variant="text" width={100} height={20} />
				</Stack>
				<Skeleton variant="text" width="90%" height={16} />
				<Skeleton variant="text" width="60%" height={16} />
			</Box>
		</Box>
	</Box>
));
SkeletonReels.displayName = "SkeletonReels";

// =============================================================================
// MEDIA SKELETON
// =============================================================================
export const MediaSkeleton = memo(() => (
	<Skeleton
		variant="rectangular"
		animation="wave"
		sx={{
			position: "absolute",
			top: 0,
			left: 0,
			width: "100%",
			height: "100%",
			bgcolor: (theme) =>
				theme.palette.mode === "dark"
					? "rgba(255,255,255,0.05)"
					: "rgba(0,0,0,0.04)",
		}}
	/>
));
MediaSkeleton.displayName = "MediaSkeleton";

// =============================================================================
// MEDIA ERROR FALLBACK
// =============================================================================
export const MediaErrorFallback = memo(({ type = "image", message }) => {
	const isVideo = type === "video";
	const defaultMessage = isVideo ? "Video unavailable" : "Image unavailable";

	return (
		<Box
			sx={{
				position: "absolute",
				top: 0,
				left: 0,
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				bgcolor: (theme) =>
					theme.palette.mode === "dark"
						? "rgba(255,255,255,0.03)"
						: "rgba(0,0,0,0.02)",
				color: "text.disabled",
				gap: 1,
			}}
		>
			<Box
				component="span"
				sx={{
					fontSize: 48,
					opacity: 0.5,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				{isVideo ? "📹" : "🖼️"}
			</Box>
			<Box
				component="span"
				sx={{ fontSize: "0.75rem", color: "text.disabled" }}
			>
				{message || defaultMessage}
			</Box>
		</Box>
	);
});
MediaErrorFallback.displayName = "MediaErrorFallback";

// =============================================================================
// EXPORTS
// =============================================================================
export { SkeletonPostCard };
