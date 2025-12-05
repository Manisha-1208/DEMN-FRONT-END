/**
 * ReelAIChat Component
 * Contextual AI chat panel for discussing reel content
 * Desktop: Side panel | Mobile: Bottom sheet
 * Neutral dark theme with markdown support
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Box,
    Typography,
    IconButton,
    TextField,
    Avatar,
    CircularProgress,
    Chip,
    alpha,
    useTheme,
    useMediaQuery,
    SwipeableDrawer,
    Paper,
    Skeleton,
} from '@mui/material';
import {
    Close as CloseIcon,
    Send as SendIcon,
    Person as PersonIcon,
    Refresh as RefreshIcon,
    KeyboardArrowDown as CollapseIcon,
} from '@mui/icons-material';
import ReactMarkdown from 'react-markdown';
import { reelsAPI } from '../../../services/api';
import DEMNIcon from './DEMNIcon';

const MotionBox = motion.create(Box);
const MotionPaper = motion.create(Paper);

// Simple AI Avatar
const AIAvatar = () => {
    const theme = useTheme();
    return (
        <Avatar
            sx={{
                width: 32,
                height: 32,
                bgcolor: theme.palette.action.hover,
            }}
        >
            <DEMNIcon size={18} />
        </Avatar>
    );
};

// Markdown styles for chat messages
const MarkdownComponents = ({ theme }) => ({
    p: ({ children }) => (
        <Typography
            component="p"
            sx={{
                fontSize: '0.875rem',
                lineHeight: 1.6,
                mb: 1,
                '&:last-child': { mb: 0 },
            }}
        >
            {children}
        </Typography>
    ),
    strong: ({ children }) => (
        <Box component="strong" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
            {children}
        </Box>
    ),
    em: ({ children }) => (
        <Box component="em" sx={{ fontStyle: 'italic' }}>
            {children}
        </Box>
    ),
    ul: ({ children }) => (
        <Box component="ul" sx={{ pl: 2, mb: 1 }}>
            {children}
        </Box>
    ),
    ol: ({ children }) => (
        <Box component="ol" sx={{ pl: 2, mb: 1 }}>
            {children}
        </Box>
    ),
    li: ({ children }) => (
        <Box component="li" sx={{ fontSize: '0.875rem', mb: 0.5 }}>
            {children}
        </Box>
    ),
    code: ({ children, inline }) =>
        inline ? (
            <Box
                component="code"
                sx={{
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    color: theme.palette.primary.main,
                    px: 0.5,
                    py: 0.25,
                    borderRadius: 0.5,
                    fontSize: '0.8rem',
                    fontFamily: 'monospace',
                }}
            >
                {children}
            </Box>
        ) : (
            <Box
                component="pre"
                sx={{
                    bgcolor: theme.palette.background.default,
                    p: 1.5,
                    borderRadius: 1,
                    overflow: 'auto',
                    fontSize: '0.8rem',
                    fontFamily: 'monospace',
                    mb: 1,
                }}
            >
                <code>{children}</code>
            </Box>
        ),
    a: ({ children, href }) => (
        <Box
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
                color: theme.palette.primary.main,
                textDecoration: 'underline',
                '&:hover': { opacity: 0.8 },
            }}
        >
            {children}
        </Box>
    ),
});

// Chat message component with markdown support
const ChatMessage = ({ message, isUser }) => {
    const theme = useTheme();
    return (
        <MotionBox
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
            sx={{
                display: 'flex',
                justifyContent: isUser ? 'flex-end' : 'flex-start',
                mb: 2,
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: isUser ? 'row-reverse' : 'row',
                    alignItems: 'flex-start',
                    gap: 1,
                    maxWidth: '85%',
                }}
            >
                {isUser ? (
                    <Avatar
                        sx={{
                            width: 32,
                            height: 32,
                            bgcolor: theme.palette.primary.dark,
                            fontSize: '0.875rem',
                        }}
                    >
                        <PersonIcon sx={{ fontSize: 18 }} />
                    </Avatar>
                ) : (
                    <AIAvatar />
                )}
                <Box
                    sx={{
                        bgcolor: isUser ? theme.palette.primary.dark : theme.palette.background.paper,
                        color: isUser ? theme.palette.primary.contrastText : theme.palette.text.primary,
                        px: 1.5,
                        py: 1,
                        borderRadius: 2,
                        borderTopRightRadius: isUser ? 4 : 16,
                        borderTopLeftRadius: isUser ? 16 : 4,
                        border: `1px solid ${theme.palette.divider}`,
                    }}
                >
                    {isUser ? (
                        <Typography
                            variant="body2"
                            sx={{
                                lineHeight: 1.5,
                                whiteSpace: 'pre-wrap',
                                wordBreak: 'break-word',
                                fontSize: '0.875rem',
                            }}
                        >
                            {message.content}
                        </Typography>
                    ) : (
                        <Box sx={{ '& > *:first-of-type': { mt: 0 } }}>
                            <ReactMarkdown components={MarkdownComponents({ theme })}>
                                {message.content}
                            </ReactMarkdown>
                        </Box>
                    )}
                </Box>
            </Box>
        </MotionBox>
    );
};

// Simple suggestion chip
const SuggestionChip = ({ question, onClick }) => {
    const theme = useTheme();
    return (
        <Chip
            label={question}
            onClick={onClick}
            size="small"
            sx={{
                bgcolor: theme.palette.action.hover,
                color: theme.palette.text.primary,
                border: `1px solid ${theme.palette.divider}`,
                fontSize: '0.75rem',
                height: 28,
                cursor: 'pointer',
                '&:hover': {
                    bgcolor: theme.palette.divider,
                    borderColor: theme.palette.text.secondary,
                },
            }}
        />
    );
};

// Loading skeleton
const InsightsSkeleton = () => {
    const theme = useTheme();
    return (
        <Box sx={{ p: 2 }}>
            <Skeleton variant="text" width="80%" height={20} sx={{ bgcolor: theme.palette.action.hover }} />
            <Skeleton variant="text" width="60%" height={20} sx={{ bgcolor: theme.palette.action.hover, mt: 1 }} />
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                <Skeleton variant="rounded" width={120} height={28} sx={{ bgcolor: theme.palette.action.hover, borderRadius: 4 }} />
                <Skeleton variant="rounded" width={140} height={28} sx={{ bgcolor: theme.palette.action.hover, borderRadius: 4 }} />
            </Box>
        </Box>
    );
};

// Simple typing indicator
const TypingIndicator = () => {
    const theme = useTheme();
    return (
        <MotionBox
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mb: 2,
            }}
        >
            <AIAvatar />
            <Box
                sx={{
                    bgcolor: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    px: 1.5,
                    py: 1,
                    borderRadius: 2,
                    borderTopLeftRadius: 4,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                }}
            >
                {[0, 1, 2].map((i) => (
                    <MotionBox
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.2,
                        }}
                        sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            bgcolor: theme.palette.text.secondary,
                        }}
                    />
                ))}
            </Box>
        </MotionBox>
    );
};

// Main Chat Panel Component - Neutral dark theme
const ChatPanel = ({
    reel,
    onClose,
    isMobile,
}) => {
    const theme = useTheme();
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [insights, setInsights] = useState(null);
    const [isLoadingInsights, setIsLoadingInsights] = useState(true);
    const [error, setError] = useState(null);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Scroll to bottom when new messages arrive
    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages, scrollToBottom]);

    // Fetch initial insights when chat opens
    useEffect(() => {
        const fetchInsights = async () => {
            if (!reel?.id) return;

            setIsLoadingInsights(true);
            try {
                const response = await reelsAPI.getChatInsights(reel.id);
                setInsights(response.data);
            } catch (err) {
                console.error('Failed to fetch insights:', err);
                setInsights({
                    summary: "Ask me anything about this reel - claims, content, or fact-check results.",
                    suggested_questions: [
                        "What is this reel about?",
                        "Has this been fact-checked?",
                        "Are there any disputed claims?",
                    ],
                    fallback: true,
                });
            } finally {
                setIsLoadingInsights(false);
            }
        };

        fetchInsights();
    }, [reel?.id]);

    // Send message
    const handleSend = async (messageText = inputValue.trim()) => {
        if (!messageText || isLoading) return;

        const userMessage = { role: 'user', content: messageText };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);
        setError(null);

        try {
            const history = messages.map(m => ({
                role: m.role,
                content: m.content,
            }));

            const response = await reelsAPI.chat(reel.id, messageText, history);

            if (response.data.success) {
                const aiMessage = { role: 'assistant', content: response.data.response };
                setMessages(prev => [...prev, aiMessage]);
            } else {
                throw new Error(response.data.message || 'Failed to get response');
            }
        } catch (err) {
            console.error('Chat error:', err);
            setError('Unable to get a response. Please try again.');
            setMessages(prev => prev.slice(0, -1));
        } finally {
            setIsLoading(false);
            inputRef.current?.focus();
        }
    };

    const handleSuggestionClick = (question) => {
        handleSend(question);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleReset = () => {
        setMessages([]);
        setError(null);
    };

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                bgcolor: theme.palette.background.default,
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    px: 2,
                    py: 1.5,
                    bgcolor: theme.palette.background.paper,
                    borderBottom: `1px solid ${theme.palette.divider}`,
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ width: 36, height: 36, bgcolor: theme.palette.action.hover }}>
                        <DEMNIcon size={20} />
                    </Avatar>
                    <Box>
                        <Typography
                            variant="subtitle2"
                            sx={{
                                fontWeight: 600,
                                color: theme.palette.text.primary,
                            }}
                        >
                            Ask D.E.M.N
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{
                                color: theme.palette.text.secondary,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 0.5,
                                fontSize: '0.7rem',
                            }}
                        >
                            <Box
                                sx={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: '50%',
                                    bgcolor: '#22c55e',
                                }}
                            />
                            AI-powered analysis
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {messages.length > 0 && (
                        <IconButton
                            size="small"
                            onClick={handleReset}
                            sx={{ color: theme.palette.text.secondary, '&:hover': { color: theme.palette.text.primary } }}
                        >
                            <RefreshIcon fontSize="small" />
                        </IconButton>
                    )}
                    <IconButton
                        size="small"
                        onClick={onClose}
                        sx={{ color: theme.palette.text.secondary, '&:hover': { color: theme.palette.text.primary } }}
                    >
                        {isMobile ? <CollapseIcon /> : <CloseIcon fontSize="small" />}
                    </IconButton>
                </Box>
            </Box>

            {/* Messages Area */}
            <Box
                sx={{
                    flex: 1,
                    overflowY: 'auto',
                    px: 2,
                    py: 2,
                    '&::-webkit-scrollbar': { width: 4 },
                    '&::-webkit-scrollbar-thumb': {
                        bgcolor: theme.palette.divider,
                        borderRadius: 2,
                    },
                }}
            >
                {/* Initial State */}
                {isLoadingInsights ? (
                    <InsightsSkeleton />
                ) : insights && messages.length === 0 ? (
                    <Box>
                        {/* Summary */}
                        {insights.summary && (
                            <Box
                                sx={{
                                    mb: 2.5,
                                    p: 2,
                                    bgcolor: theme.palette.background.paper,
                                    borderRadius: 2,
                                    borderLeft: `3px solid ${theme.palette.text.secondary}`,
                                    border: `1px solid ${theme.palette.divider}`,
                                    borderLeftWidth: 3,
                                    borderLeftColor: theme.palette.text.secondary,
                                }}
                            >
                                <Typography
                                    variant="body2"
                                    sx={{ color: theme.palette.text.primary, lineHeight: 1.5 }}
                                >
                                    {insights.summary}
                                </Typography>
                            </Box>
                        )}

                        {/* Suggested Questions */}
                        {insights.suggested_questions?.length > 0 && (
                            <Box>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        color: theme.palette.text.secondary,
                                        fontWeight: 600,
                                        mb: 1,
                                        display: 'block',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        fontSize: '0.65rem',
                                    }}
                                >
                                    Suggested Questions
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                                    {insights.suggested_questions.map((q, i) => (
                                        <SuggestionChip
                                            key={i}
                                            question={q}
                                            onClick={() => handleSuggestionClick(q)}
                                        />
                                    ))}
                                </Box>
                            </Box>
                        )}
                    </Box>
                ) : null}

                {/* Chat Messages */}
                <AnimatePresence>
                    {messages.map((msg, idx) => (
                        <ChatMessage
                            key={idx}
                            message={msg}
                            isUser={msg.role === 'user'}
                        />
                    ))}
                </AnimatePresence>

                {/* Typing Indicator */}
                <AnimatePresence>
                    {isLoading && <TypingIndicator />}
                </AnimatePresence>

                {/* Error */}
                {error && (
                    <Box
                        sx={{
                            textAlign: 'center',
                            py: 1,
                            px: 2,
                            bgcolor: alpha(theme.palette.error.main, 0.1),
                            border: `1px solid ${alpha(theme.palette.error.main, 0.3)}`,
                            borderRadius: 1,
                            mb: 2,
                        }}
                    >
                        <Typography variant="caption" sx={{ color: theme.palette.error.main }}>
                            {error}
                        </Typography>
                    </Box>
                )}

                <div ref={messagesEndRef} />
            </Box>

            {/* Input Area */}
            <Box
                sx={{
                    p: 1.5,
                    px: isMobile ? 'max(1.5rem, calc(1.5rem + env(safe-area-inset-left)))' : 1.5,
                    borderTop: `1px solid ${theme.palette.divider}`,
                    bgcolor: theme.palette.background.paper,
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: 1,
                        bgcolor: theme.palette.background.default,
                        borderRadius: 2,
                        border: `1px solid ${theme.palette.divider}`,
                        '&:focus-within': {
                            borderColor: theme.palette.text.secondary,
                        },
                    }}
                >
                    <TextField
                        inputRef={inputRef}
                        fullWidth
                        multiline
                        maxRows={3}
                        placeholder="Ask about this reel..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        disabled={isLoading}
                        variant="standard"
                        InputProps={{
                            disableUnderline: true,
                            sx: {
                                px: 1.5,
                                py: 1,
                                fontSize: '0.875rem',
                                color: theme.palette.text.primary,
                                '& input::placeholder, & textarea::placeholder': {
                                    color: theme.palette.text.secondary,
                                    opacity: 1,
                                },
                            },
                        }}
                    />
                    <IconButton
                        onClick={() => handleSend()}
                        disabled={!inputValue.trim() || isLoading}
                        sx={{
                            color: inputValue.trim() ? theme.palette.text.primary : theme.palette.divider,
                            mr: 0.5,
                            mb: 0.5,
                            '&:hover': {
                                color: theme.palette.primary.main,
                            },
                        }}
                    >
                        {isLoading ? (
                            <CircularProgress size={20} sx={{ color: theme.palette.text.secondary }} />
                        ) : (
                            <SendIcon fontSize="small" />
                        )}
                    </IconButton>
                </Box>
                <Typography
                    variant="caption"
                    sx={{
                        display: 'block',
                        textAlign: 'center',
                        mt: 1,
                        color: theme.palette.divider,
                        fontSize: '0.6rem',
                    }}
                >
                    Powered by D.E.M.N AI
                </Typography>
            </Box>
        </Box>
    );
};

// Main Export - Handles Desktop/Mobile rendering
const ReelAIChat = ({ open, onClose, reel }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    if (!reel) return null;

    // Mobile - Bottom Sheet Drawer
    if (isMobile) {
        return (
            <SwipeableDrawer
                anchor="bottom"
                open={open}
                onClose={onClose}
                onOpen={() => { }}
                disableSwipeToOpen
                PaperProps={{
                    sx: {
                        // Fill viewport but respect safe-area insets (navbar hidden in Reels)
                        height: 'min(85vh, calc(100vh - env(safe-area-inset-bottom)))',
                        maxHeight: 'calc(100vh - env(safe-area-inset-bottom) - var(--app-mobile-bottom-offset, 0px))',
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                        overflow: 'hidden',
                        bgcolor: theme.palette.background.default,
                        pb: 'calc(env(safe-area-inset-bottom) + var(--app-mobile-bottom-offset, 0px))',
                    },
                }}
                ModalProps={{
                    keepMounted: true,
                }}
            >
                {/* Drag Handle */}
                <Box
                    sx={{
                        width: 40,
                        height: 4,
                        bgcolor: theme.palette.divider,
                        borderRadius: 2,
                        mx: 'auto',
                        mt: 1.5,
                        mb: 0.5,
                    }}
                />
                <ChatPanel
                    reel={reel}
                    onClose={onClose}
                    isMobile={true}
                />
            </SwipeableDrawer>
        );
    }

    // Desktop - Side Panel
    return (
        <AnimatePresence>
            {open && (
                <MotionPaper
                    initial={{ x: '100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{ type: 'spring', damping: 30, stiffness: 400 }}
                    elevation={0}
                    sx={{
                        position: 'fixed',
                        top: 0,
                        right: 0,
                        width: { md: 360, lg: 380 },
                        height: '100vh',
                        zIndex: 1200,
                        overflow: 'hidden',
                        borderRadius: 0,
                        bgcolor: theme.palette.background.default,
                        borderLeft: `1px solid ${theme.palette.divider}`,
                    }}
                >
                    <ChatPanel
                        reel={reel}
                        onClose={onClose}
                        isMobile={false}
                    />
                </MotionPaper>
            )}
        </AnimatePresence>
    );
};

export default ReelAIChat;
