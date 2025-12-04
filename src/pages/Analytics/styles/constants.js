// Color gradients for cards
export const cardGradients = {
  posts: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  reels: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  followers: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  likes: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  comments: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  engagement: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)',
};

// Status colors
export const statusColors = {
  verified: '#4caf50',
  disputed: '#f44336',
  pending: '#ff9800',
  personal: '#2196f3',
};

// Animation durations
export const animationDurations = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
};

// Keyframe animations
export const keyframes = {
  gradientShift: {
    '@keyframes gradientShift': {
      '0%': { backgroundPosition: '0% 50%' },
      '50%': { backgroundPosition: '100% 50%' },
      '100%': { backgroundPosition: '0% 50%' },
    },
  },
  float: {
    '@keyframes float': {
      '0%, 100%': { transform: 'translateY(0px)' },
      '50%': { transform: 'translateY(-10px)' },
    },
  },
  pulse: {
    '@keyframes pulse': {
      '0%, 100%': { opacity: 1, transform: 'scale(1)' },
      '50%': { opacity: 0.7, transform: 'scale(0.98)' },
    },
  },
  shimmer: {
    '@keyframes shimmer': {
      '0%': { backgroundPosition: '-200% 0' },
      '100%': { backgroundPosition: '200% 0' },
    },
  },
  glow: {
    '@keyframes glow': {
      '0%, 100%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)' },
      '50%': { boxShadow: '0 0 40px rgba(99, 102, 241, 0.6)' },
    },
  },
  countUp: {
    '@keyframes countUp': {
      '0%': { opacity: 0, transform: 'translateY(10px)' },
      '100%': { opacity: 1, transform: 'translateY(0)' },
    },
  },
  slideInLeft: {
    '@keyframes slideInLeft': {
      '0%': { opacity: 0, transform: 'translateX(-20px)' },
      '100%': { opacity: 1, transform: 'translateX(0)' },
    },
  },
  slideInRight: {
    '@keyframes slideInRight': {
      '0%': { opacity: 0, transform: 'translateX(20px)' },
      '100%': { opacity: 1, transform: 'translateX(0)' },
    },
  },
  scaleIn: {
    '@keyframes scaleIn': {
      '0%': { opacity: 0, transform: 'scale(0.9)' },
      '100%': { opacity: 1, transform: 'scale(1)' },
    },
  },
  rotateIn: {
    '@keyframes rotateIn': {
      '0%': { opacity: 0, transform: 'rotate(-10deg) scale(0.9)' },
      '100%': { opacity: 1, transform: 'rotate(0deg) scale(1)' },
    },
  },
};

// Glassmorphism styles
export const glassmorphism = {
  light: {
    background: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
  },
  dark: {
    background: 'rgba(30, 30, 30, 0.7)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
};