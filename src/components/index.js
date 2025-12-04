/**
 * Components Index
 * Central export point for all components
 * 
 * Structure:
 * - mobile/    - Mobile-specific components (bottom sheets, etc.)
 * - feedback/  - Loading states, skeletons, error displays
 * - PostCard/  - Post-related components and modals
 */

// ==================== MOBILE COMPONENTS ====================
export {
  MobileBottomSheet,
  BottomSheetOption,
  BottomSheetOptionText,
  BottomSheetOptionSubtext,
  BottomSheetDivider,
  BottomSheetButton,
  BottomSheetIconBox,
} from './mobile';

// ==================== FEEDBACK COMPONENTS ====================
export {
  Spinner,
  LoadingScreen,
  EmptyState,
  ProcessingTracker,
  ErrorBoundary,
  SkeletonAnalyticsDashboard,
  SkeletonReportList,
  SkeletonFactCheckDashboard,
  SkeletonFeed,
  SkeletonExplore,
  SkeletonProfile,
  SkeletonText,
} from './feedback';

// ==================== STANDALONE COMPONENTS ====================
// These can be gradually moved to categorized folders

// Layout
export { default as Navbar } from './Navbar';

// Social/Features
export { default as CommentSection } from './CommentSection';
export { default as NotificationBell } from './NotificationBell';

// Forms
export { default as AuthForm } from './AuthForm';
export { default as CreateContentForm } from './CreateContentForm';

// Modals
export { default as AIConsentModal } from './AIConsentModal';
export { default as EditProfileModal } from './EditProfileModal';

// Misc
export { default as InstallPWA } from './InstallPWA';

// PostCard (main component - internal modals are private to PostCard)
export { default as PostCard } from './PostCard';
