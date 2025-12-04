/**
 * Platform Stats - Keyframe Animations
 * Beautiful, immersive animations for the marketing-style stats page
 */

import { keyframes } from '@mui/material';

// Hero gradient shift animation
export const gradientShift = keyframes`
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
`;

// Floating animation for cards
export const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

// Pulse glow effect
export const pulseGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
  }
  50% {
    box-shadow: 0 0 40px rgba(139, 92, 246, 0.4), 0 0 60px rgba(236, 72, 153, 0.2);
  }
`;

// Counter number animation
export const countUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Rotate animation for decorative elements
export const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

// Scale pulse for badges
export const scalePulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

// Shimmer effect for loading states
export const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

// Wave animation for backgrounds
export const wave = keyframes`
  0% {
    transform: translateX(-100%) translateY(0);
  }
  50% {
    transform: translateX(0) translateY(-20px);
  }
  100% {
    transform: translateX(100%) translateY(0);
  }
`;

// Particle float animation
export const particleFloat = keyframes`
  0%, 100% {
    transform: translateY(0) translateX(0) scale(1);
    opacity: 0.3;
  }
  25% {
    transform: translateY(-20px) translateX(10px) scale(1.1);
    opacity: 0.5;
  }
  50% {
    transform: translateY(-10px) translateX(-5px) scale(0.9);
    opacity: 0.4;
  }
  75% {
    transform: translateY(-30px) translateX(15px) scale(1.05);
    opacity: 0.6;
  }
`;

// Network pulse for connection visualization
export const networkPulse = keyframes`
  0%, 100% {
    opacity: 0.1;
    transform: scale(1);
  }
  50% {
    opacity: 0.3;
    transform: scale(1.1);
  }
`;

// Verification scan line
export const scanLine = keyframes`
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  50% {
    opacity: 0.6;
  }
  100% {
    transform: translateX(100%);
    opacity: 0;
  }
`;

// Card entrance animation
export const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Glow border animation
export const borderGlow = keyframes`
  0%, 100% {
    border-color: rgba(139, 92, 246, 0.3);
  }
  50% {
    border-color: rgba(139, 92, 246, 0.6);
  }
`;

// Stats bar fill animation
export const fillBar = keyframes`
  from {
    width: 0%;
  }
  to {
    width: var(--fill-width, 100%);
  }
`;

// Typewriter cursor blink
export const blink = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
`;

// 3D rotation for showcase cards
export const rotate3D = keyframes`
  0% {
    transform: perspective(1000px) rotateY(-5deg) rotateX(5deg);
  }
  50% {
    transform: perspective(1000px) rotateY(5deg) rotateX(-5deg);
  }
  100% {
    transform: perspective(1000px) rotateY(-5deg) rotateX(5deg);
  }
`;

// Orbit animation for decorative dots
export const orbit = keyframes`
  from {
    transform: rotate(0deg) translateX(50px) rotate(0deg);
  }
  to {
    transform: rotate(360deg) translateX(50px) rotate(-360deg);
  }
`;

export default {
  gradientShift,
  float,
  pulseGlow,
  countUp,
  rotate,
  scalePulse,
  shimmer,
  wave,
  particleFloat,
  networkPulse,
  scanLine,
  slideUp,
  borderGlow,
  fillBar,
  blink,
  rotate3D,
  orbit,
};
