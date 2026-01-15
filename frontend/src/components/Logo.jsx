import React from 'react'

export default function Logo({ className = "w-8 h-8" }) {
  return (
    <svg 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Minimalist design: Flowing waves representing federated learning data flow */}
      {/* Top wave - incoming distributed data */}
      <path
        d="M4 12 Q16 6, 28 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Bottom wave - aggregated output */}
      <path
        d="M4 20 Q16 26, 28 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Central hub representing aggregation/learning */}
      <circle cx="16" cy="16" r="3.5" fill="currentColor" opacity="0.9" />
      {/* Small nodes representing distributed devices/data points */}
      <circle cx="6" cy="12" r="1.5" fill="currentColor" />
      <circle cx="6" cy="20" r="1.5" fill="currentColor" />
      <circle cx="26" cy="12" r="1.5" fill="currentColor" />
      <circle cx="26" cy="20" r="1.5" fill="currentColor" />
    </svg>
  )
}

