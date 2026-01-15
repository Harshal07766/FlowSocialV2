import React from 'react'

export function ShieldCheck(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 3l7 4v5c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V7l7-4z" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M8 12l2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Share2(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M12 16V4" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M7 8l5-4 5 4" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  )
}

export function Sparkles(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 3l1.8 3.6L18 8.4l-3.6 1.8L12 14l-1.8-3.8L6 8.4l4.2-1.8L12 3z" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="19" cy="5" r="1" fill="currentColor"/>
      <circle cx="5" cy="19" r="1" fill="currentColor"/>
    </svg>
  )
}
