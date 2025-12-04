/**
 * Platform Stats - Theme Constants
 * Consistent styling tokens for the platform stats page
 */

// Gradient definitions
export const gradients = {
  // Primary purple to pink gradient
  primary: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
  primaryHover: 'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
  
  // Info blue gradient
  info: 'linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)',
  
  // Success green gradient
  success: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
  
  // Warning amber gradient
  warning: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
  
  // Error rose gradient
  error: 'linear-gradient(135deg, #F43F5E 0%, #FB7185 100%)',
  
  // Subtle background gradients
  subtle: {
    purple: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
    blue: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
    green: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(52, 211, 153, 0.1) 100%)',
  },
  
  // Mesh gradient for hero sections
  mesh: `
    radial-gradient(at 40% 20%, rgba(139, 92, 246, 0.15) 0px, transparent 50%),
    radial-gradient(at 80% 0%, rgba(236, 72, 153, 0.1) 0px, transparent 50%),
    radial-gradient(at 0% 50%, rgba(59, 130, 246, 0.1) 0px, transparent 50%),
    radial-gradient(at 80% 50%, rgba(16, 185, 129, 0.1) 0px, transparent 50%),
    radial-gradient(at 0% 100%, rgba(139, 92, 246, 0.1) 0px, transparent 50%)
  `,
};

// Glass morphism effects
export const glassMorphism = {
  light: {
    background: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
  },
  dark: {
    background: 'rgba(30, 30, 30, 0.7)',
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
};

// Shadow definitions
export const shadows = {
  // Card shadows
  card: {
    default: '0 4px 20px rgba(0, 0, 0, 0.08)',
    hover: '0 8px 40px rgba(0, 0, 0, 0.12)',
    elevated: '0 12px 48px rgba(0, 0, 0, 0.16)',
  },
  
  // Colored shadows
  colored: {
    purple: '0 8px 32px rgba(139, 92, 246, 0.25)',
    pink: '0 8px 32px rgba(236, 72, 153, 0.25)',
    blue: '0 8px 32px rgba(59, 130, 246, 0.25)',
    green: '0 8px 32px rgba(16, 185, 129, 0.25)',
  },
  
  // Glow effects
  glow: {
    purple: '0 0 40px rgba(139, 92, 246, 0.3)',
    pink: '0 0 40px rgba(236, 72, 153, 0.3)',
    blue: '0 0 40px rgba(59, 130, 246, 0.3)',
    success: '0 0 40px rgba(16, 185, 129, 0.3)',
  },
};

// Border radius tokens
export const borderRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  full: '9999px',
};

// Spacing scale
export const spacing = {
  section: { xs: 4, sm: 6, md: 8 },
  card: { xs: 2, sm: 3, md: 4 },
  element: { xs: 1.5, sm: 2, md: 2.5 },
};

// Transition presets
export const transitions = {
  fast: 'all 0.15s ease-out',
  default: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  slow: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
  spring: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
};

// Z-index scale
export const zIndex = {
  background: -1,
  default: 0,
  card: 1,
  overlay: 10,
  modal: 100,
  tooltip: 1000,
};

// Typography variants
export const typography = {
  hero: {
    fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem', lg: '4rem' },
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: '-0.02em',
  },
  sectionTitle: {
    fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
    fontWeight: 700,
    lineHeight: 1.2,
  },
  statNumber: {
    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
    fontWeight: 800,
    lineHeight: 1,
  },
  statLabel: {
    fontSize: { xs: '0.75rem', sm: '0.875rem' },
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
};

export default {
  gradients,
  glassMorphism,
  shadows,
  borderRadius,
  spacing,
  transitions,
  zIndex,
  typography,
};
