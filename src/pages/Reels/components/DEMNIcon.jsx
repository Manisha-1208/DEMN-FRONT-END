/**
 * D.E.M.N Product Icon Component
 * Reusable SVG icon component for brand consistency
 */
import { useId } from 'react';

const DEMNIcon = ({ size = 24, className, sx }) => {
    // Generate unique ID for gradient to avoid conflicts with multiple instances
    const gradientId = useId();

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            width={size}
            height={size}
            className={className}
            style={sx}
            role="img"
            aria-label="D.E.M.N icon"
        >
            <defs>
                <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00E7FF" />
                    <stop offset="55%" stopColor="#009dff" />
                    <stop offset="85%" stopColor="#FF7A00" />
                    <stop offset="100%" stopColor="#FF4D00" />
                </linearGradient>
            </defs>
            <g
                transform="translate(12 12)"
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="20" cy="20" r="13.5" />
                <path d="M20 4.5C28 4.5 34.5 11 34.5 19" />
                <path d="M20 35.5C28 35.5 34.5 29 34.5 21" />
                <path d="M4.5 20C4.5 12 11 5.5 19 5.5" />
                <path d="M4.5 20C4.5 28 11 34.5 19 34.5" />
            </g>
        </svg>
    );
};

export default DEMNIcon;
