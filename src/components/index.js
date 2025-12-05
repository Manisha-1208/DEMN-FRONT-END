/**
 * Components Index
 * Central export point for all components
 *
 * Structure:
 * - mobile/    - Mobile-specific components (bottom sheets, etc.)
 * - feedback/  - Loading states, skeletons, error displays
 * - PostCard/  - Post-related components and modals
 */

// ==================== FEEDBACK COMPONENTS ====================
export {
	EmptyState,
	ErrorBoundary,
	LoadingScreen,
	ProcessingTracker,
	SkeletonExplore,
	SkeletonFeed,
	SkeletonPostCard,
	SkeletonProfile,
	SkeletonReels,
	Spinner,
} from "./feedback";
// ==================== MOBILE COMPONENTS ====================
export {
	BottomSheetButton,
	BottomSheetDivider,
	BottomSheetIconBox,
	BottomSheetOption,
	BottomSheetOptionSubtext,
	BottomSheetOptionText,
	MobileBottomSheet,
} from "./mobile";

// ==================== STANDALONE COMPONENTS ====================
// These can be gradually moved to categorized folders

// Modals
export { default as AIConsentModal } from "./AIConsentModal";
// Forms
export { default as AuthForm } from "./AuthForm";
// Social/Features
export { default as CommentSection } from "./CommentSection";
export { default as CreateContentForm } from "./CreateContentForm";
export { default as EditProfileModal } from "./EditProfileModal";
// Misc
export { default as InstallPWA } from "./InstallPWA";
// Layout
export { default as Navbar } from "./Navbar";
export { default as NotificationBell } from "./NotificationBell";

// PostCard (main component - internal modals are private to PostCard)
export { default as PostCard } from "./PostCard";
