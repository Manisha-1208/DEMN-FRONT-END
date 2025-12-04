/**
 * Mobile-specific components
 * These components are optimized for touch interactions and mobile UX patterns
 * Performance-optimized with memoization and GPU acceleration
 */

// Bottom Sheet Component - Primary mobile navigation/action sheet
export {
    default as MobileBottomSheet,
    BottomSheetOption,
    BottomSheetOptionText,
    BottomSheetOptionSubtext,
    BottomSheetDivider,
    BottomSheetButton,
    BottomSheetIconBox,
} from './MobileBottomSheet';

// Typography system
export { mobileTypography, mobileTextStyles, mobileScaling } from './styles/typography';

// Mobile-specific style overrides - organized by component
export { mobileCommentStyles } from './styles/CommentSectionStyles';
export { mobileFactCheckStyles } from './styles/FactCheckModalStyles';
export { mobilePostOptionsStyles, desktopPostOptionsStyles } from './styles/PostOptionsModalStyles';
export { mobileDeleteConfirmStyles, desktopDeleteConfirmStyles } from './styles/DeleteConfirmModalStyles';
export { mobileFeedCreateStyles, feedCreateSheetConfig } from './styles/FeedCreateStyles';
export { mobileNavbarActionsStyles, navbarActionsSheetConfig } from './styles/NavbarActionsStyles';
