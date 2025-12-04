import PropTypes from 'prop-types';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import {
    Close as CloseIcon,
    ChatBubbleOutline as ChatBubbleIcon,
} from '@mui/icons-material';
import { MobileBottomSheet } from '../mobile';
import CommentSection from '../CommentSection';

const CommentsModal = ({
    open,
    onClose,
    contentId,
    type,
    initialCommentsCount,
}) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    // Don't render anything if not open - prevents API calls for all posts
    if (!open) return null;

    // Mobile Bottom Sheet
    if (isMobile) {
        return (
            <MobileBottomSheet
                open={open}
                onClose={onClose}
                title="Comments"
                titleIcon={<ChatBubbleIcon sx={{ fontSize: 20, color: 'primary.main' }} />}
                fullHeight
                contentSx={{ px: 2, pb: 2, display: 'flex', flexDirection: 'column' }}
            >
                <CommentSection
                    contentId={contentId}
                    type={type}
                    initialCommentsCount={initialCommentsCount}
                />
            </MobileBottomSheet>
        );
    }

    // Desktop Dialog
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    m: 2,
                    maxHeight: '85vh',
                },
            }}
            sx={{
                '& .MuiBackdrop-root': {
                    backdropFilter: 'blur(4px)',
                },
            }}
        >
            <IconButton
                aria-label="Close dialog"
                onClick={onClose}
                sx={{
                    position: 'absolute',
                    right: { xs: 4, sm: 8 },
                    top: { xs: 4, sm: 8 },
                    color: 'text.secondary',
                    opacity: 0.7,
                    zIndex: 1,
                    '&:hover': {
                        opacity: 1,
                        bgcolor: 'action.hover',
                    },
                }}
            >
                <CloseIcon />
            </IconButton>

            <DialogTitle
                sx={{
                    pt: 2.5,
                    pr: 6,
                    fontWeight: 700,
                    fontSize: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                }}
            >
                <ChatBubbleIcon sx={{ fontSize: 22, color: 'primary.main' }} />
                Comments
            </DialogTitle>

            <DialogContent
                sx={{
                    pt: 2,
                    px: 3,
                    pb: 3,
                }}
            >
                <CommentSection
                    contentId={contentId}
                    type={type}
                    initialCommentsCount={initialCommentsCount}
                />
            </DialogContent>
        </Dialog>
    );
};

CommentsModal.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    contentId: PropTypes.number.isRequired,
    type: PropTypes.oneOf(['post', 'reel']).isRequired,
    initialCommentsCount: PropTypes.number,
};

export default CommentsModal;
