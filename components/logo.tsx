'use client';

import React, { useId } from 'react';

interface PharmaTraceLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  className?: string;
  showText?: boolean;
}

export function PharmaTraceLogo({
  size = 'md',
  className = '',
  showText = false,
}: PharmaTraceLogoProps) {
  const id = useId().replace(/:/g, '');

  const sizePixels =
    typeof size === 'number'
      ? size
      : size === 'xs'
      ? 20
      : size === 'sm'
      ? 24
      : size === 'md'
      ? 28
      : size === 'lg'
      ? 36
      : 48; // xl

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={sizePixels}
        height={sizePixels}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-label="PharmaTrace Logo"
      >
        <defs>
          <linearGradient id={`pt-teal-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F5D4" />
            <stop offset="50%" stopColor="#00D6B4" />
            <stop offset="100%" stopColor="#00A896" />
          </linearGradient>

          <linearGradient id={`pt-bg-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#141824" />
            <stop offset="100%" stopColor="#0a0d14" />
          </linearGradient>

          <linearGradient id={`pt-stroke-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D6B4" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#00D6B4" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4cc38a" stopOpacity="0.6" />
          </linearGradient>

          <linearGradient id={`pt-glass-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D6B4" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#028090" stopOpacity="0.08" />
          </linearGradient>

          <filter id={`pt-glow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="glow" />
            <feComposite in="SourceGraphic" in2="glow" operator="over" />
          </filter>
        </defs>

        {/* Squircle Badge Frame */}
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill={`url(#pt-bg-${id})`}
          stroke={`url(#pt-stroke-${id})`}
          strokeWidth="1.2"
        />

        {/* Ambient Back Glow */}
        <circle cx="18" cy="18" r="8" fill="#00D6B4" opacity="0.12" filter={`url(#pt-glow-${id})`} />

        {/* Upper Capsule Half (Active Compound / Synthesis) */}
        <path
          d="M13 16.5 V12.5 C13 9.738 15.238 7.5 18 7.5 C20.762 7.5 23 9.738 23 12.5 V16.5 Z"
          fill={`url(#pt-teal-${id})`}
        />

        {/* Specular Glint on Upper Capsule */}
        <path
          d="M15 11 C15 9.8 16 9 17.2 8.8"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Lower Capsule Half (Glass Delivery with Digital Attestation) */}
        <path
          d="M13 19.5 V23.5 C13 26.262 15.238 28.5 18 28.5 C20.762 28.5 23 26.262 23 23.5 V19.5 Z"
          fill={`url(#pt-glass-${id})`}
          stroke={`url(#pt-teal-${id})`}
          strokeWidth="1.2"
        />

        {/* Internal Hash Chain Nodes in Lower Capsule */}
        <circle cx="18" cy="22" r="1.2" fill="#00D6B4" />
        <circle cx="18" cy="25" r="1" fill="#4cc38a" opacity="0.9" />
        <line x1="18" y1="22" x2="18" y2="25" stroke="#00D6B4" strokeWidth="0.8" strokeDasharray="1 1" />

        {/* Cryptographic Trace Chain Nodes and Bridge */}
        <line x1="7.5" y1="18" x2="13" y2="18" stroke={`url(#pt-teal-${id})`} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="23" y1="18" x2="28.5" y2="18" stroke={`url(#pt-teal-${id})`} strokeWidth="1.5" strokeLinecap="round" />

        {/* Left Telemetry Sensor Node (Manufacturer) */}
        <circle cx="6.5" cy="18" r="2.2" fill="#141824" stroke="#4cc38a" strokeWidth="1.2" />
        <circle cx="6.5" cy="18" r="1" fill="#4cc38a" />

        {/* Right Telemetry Sensor Node (Dispenser) */}
        <circle cx="29.5" cy="18" r="2.2" fill="#141824" stroke="#00D6B4" strokeWidth="1.2" />
        <circle cx="29.5" cy="18" r="1" fill="#00D6B4" />

        {/* Center Custody Lock Seal */}
        <rect x="11.5" y="16.5" width="13" height="3" rx="1.5" fill="#0b0d14" stroke="#00D6B4" strokeWidth="1" />
        <circle cx="18" cy="18" r="1" fill="#FFFFFF" />
      </svg>

      {showText && (
        <span className="text-sm font-medium tracking-tight text-[#eef0f5] whitespace-nowrap">
          PharmaTrace
        </span>
      )}
    </div>
  );
}
