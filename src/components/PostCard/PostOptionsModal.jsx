import PropTypes from 'prop-types';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  alpha,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Close as CloseIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Share as ShareIcon,
  Report as ReportIcon,
  Link as LinkIcon,
  BookmarkBorder as BookmarkIcon,
  NotificationsOff as MuteIcon,
} from '@mui/icons-material';
import {
  MobileBottomSheet,
  BottomSheetOption,
  BottomSheetOptionText,
  BottomSheetDivider,
  mobilePostOptionsStyles,
} from '../mobile';

const PostOptionsModal = ({
  isOpen,
  onClose,
  isOwnPost,
  isPost,
  onDelete,
  onViewDetails,
  onShare
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Options configuration
  const options = [
    // Owner-only options
    ...(isOwnPost ? [
      {
        id: 'delete',
        label: `Delete ${isPost ? 'Post' : 'Reel'}`,
        icon: <DeleteIcon />,
        onClick: onDelete,
        danger: true,
      },
      {
        id: 'edit',
        label: 'View Details',
        icon: <EditIcon />,
        onClick: onViewDetails,
      },
      { divider: true },
    ] : []),
    // Common options
    {
      id: 'share',
      label: `Share ${isPost ? 'Post' : 'Reel'}`,
      icon: <ShareIcon />,
      onClick: onShare,
    },
    {
      id: 'copyLink',
      label: 'Copy Link',
      icon: <LinkIcon />,
      onClick: () => {
        // Copy link logic handled via onShare for now
        onShare();
      },
    },
    {
      id: 'save',
      label: 'Save to Collection',
      icon: <BookmarkIcon />,
      onClick: () => { },
    },
    // Non-owner options
    ...(!isOwnPost ? [
      { divider: true },
      {
        id: 'mute',
        label: 'Mute this account',
        icon: <MuteIcon />,
        onClick: () => { },
      },
      {
        id: 'report',
        label: 'Report',
        icon: <ReportIcon />,
        onClick: () => { },
        danger: true,
      },
    ] : []),
  ];

  // Mobile Bottom Sheet
  if (isMobile) {
    return (
      <MobileBottomSheet
        open={isOpen}
        onClose={onClose}
        showHeader={false}
      >
        <Box sx={mobilePostOptionsStyles.container}>
          {options.map((option, index) => {
            if (option.divider) {
              return <BottomSheetDivider key={`divider-${index}`} sx={mobilePostOptionsStyles.divider} />;
            }
            return (
              <BottomSheetOption
                key={option.id}
                danger={option.danger}
                onClick={() => {
                  option.onClick?.();
                  if (option.id !== 'delete' && option.id !== 'edit') {
                    // Keep modal open for delete/edit which open other modals
                  }
                }}
                sx={mobilePostOptionsStyles.option}
              >
                <Box sx={option.danger ? mobilePostOptionsStyles.optionIconDanger : mobilePostOptionsStyles.optionIcon}>
                  {option.icon}
                </Box>
                <BottomSheetOptionText
                  sx={option.danger ? mobilePostOptionsStyles.optionTextDanger : mobilePostOptionsStyles.optionText}
                >
                  {option.label}
                </BottomSheetOptionText>
              </BottomSheetOption>
            );
          })}
        </Box>
      </MobileBottomSheet>
    );
  }

  // Desktop Dialog
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          m: 2,
          maxWidth: 400,
        },
      }}
      sx={{
        '& .MuiBackdrop-root': {
          backdropFilter: 'blur(4px)',
        },
      }}
    >
      {/* Close Button */}
      <IconButton
        aria-label="Close dialog"
        onClick={onClose}
        sx={{
          position: 'absolute',
          right: 8,
          top: 8,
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
          fontSize: '1.125rem',
          fontWeight: 700,
          color: 'text.primary',
          p: 2.5,
          pr: 6,
          borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
          textAlign: 'center',
        }}
      >
        Options
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        <List sx={{ py: 1 }}>
          {options.map((option, index) => {
            if (option.divider) {
              return (
                <Box
                  key={`divider-${index}`}
                  sx={{ height: 1, bgcolor: 'divider', my: 1 }}
                />
              );
            }
            return (
              <ListItem key={option.id} disablePadding>
                <ListItemButton
                  onClick={option.onClick}
                  sx={{
                    py: 1.75,
                    px: 3,
                    color: option.danger ? 'error.main' : 'text.primary',
                    '&:hover': {
                      bgcolor: option.danger
                        ? (theme) => alpha(theme.palette.error.main, 0.1)
                        : 'action.hover',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: option.danger ? 'error.main' : 'inherit' }}>
                    {option.icon}
                  </ListItemIcon>
                  <ListItemText primary={option.label} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </DialogContent>
    </Dialog>
  );
};

PostOptionsModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  isOwnPost: PropTypes.bool.isRequired,
  isPost: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onShare: PropTypes.func.isRequired,
};

export default PostOptionsModal;
