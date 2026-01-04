import React from 'react';

// Common props for consistent styling
const defaultProps = {
    size: 24,
    color: "currentColor",
    strokeWidth: 2,
    className: ""
};

export const Om = ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {/* Om Symbol Approximation */}
        <path d="M12 4c2-2 5-2 5 2c0 2-2 3-2 3c2 0 4 1 4 4c0 4-4 4-5 4" />
        <path d="M7 8c2.5 0 5 1.5 5 4s-2.5 4-5 4s-4-3-4-5" />
        <path d="M16.5 9.5c1 1 2.5 1 2.5 3c0.5 4-3 5.5-7 5.5" />
        <path d="M14 2c2 0 3 1 3 1" /> {/* Chandrabindu moon */}
        <circle cx="14" cy="1" r="0.5" fill={color} stroke="none" /> {/* Dot */}
    </svg>
);

export const Kalash = ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {/* Pot */}
        <path d="M6 10c0 5 2 11 6 11s6-6 6-11c0-2-1-3-2-4h-8c-1 1-2 2-2 4Z" />
        {/* Neck */}
        <path d="M8 6h8" />
        {/* Coconut/Leaves */}
        <path d="M12 2c2 0 3 2 3 4h-6c0-2 1-4 3-4Z" />
    </svg>
);

export const Namaskar = ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {/* Hands joined */}
        <path d="M12 4c0 0 3 4 5 7c1 1.5 1 4 0 6c-1 2-3 3-5 3c-2 0-4-1-5-3c-1-2-1-4.5 0-6c2-3 5-7 5-7Z" />
        <path d="M12 4v16" />
    </svg>
);

export const Diya = ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {/* Bowl */}
        <path d="M4 14c0 4 3.5 7 8 7s8-3 8-7h-16Z" />
        {/* Flame */}
        <path d="M12 2c0 0-3 5-3 8s1 4 3 4s3-1 3-4s-3-8-3-8Z" />
    </svg>
);

export const Lotus = ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {/* Center Petal */}
        <path d="M12 2c0 0 4 5 4 10s-4 8-4 8s-4-3-4-8s4-10 4-10Z" />
        {/* Side Petals */}
        <path d="M12 12c0 0 6-2 8 2c2 4-2 7-6 7" />
        <path d="M12 12c0 0-6-2-8 2c-2 4 2 7 6 7" />
    </svg>
);

export const Bell = ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {/* Bell Body */}
        <path d="M6 8c0-3 3-5 6-5s6 2 6 5v8h-12v-8Z" />
        {/* Top Handle */}
        <path d="M10 3h4" />
        {/* Clapper */}
        <path d="M10 16v1a2 2 0 0 0 4 0v-1" />
        {/* Rim details */}
        <path d="M4 16h16" />
    </svg>
);
