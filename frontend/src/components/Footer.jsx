import React from 'react'

export default function Footer() {
  return (
    <footer className="py-10 border-t border-white/10">
      <div className="container mx-auto px-6 text-sm text-neutral-400">
        <div className="flex items-center justify-between">
          <p>© {new Date().getFullYear()} FlowSocial</p>
          <a href="https://github.com" className="hover:text-neutral-200">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
