import React from 'react'
import { motion } from 'framer-motion'
import HeroDemo from './HeroDemo'

export default function Hero() {
  return (
    <div id="home" className="relative min-h-screen overflow-hidden bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 pt-16">
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      {/* Content - Centered */}
      <div className="relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-br from-white via-white/95 to-white/80 text-transparent bg-clip-text mb-6">
              FlowSocial:
              <br />
              Privacy-First Learning
            </h1>
            <p className="mt-6 text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              A federated learning platform that enables privacy-preserving social networks.
              Train ML models collaboratively while keeping data private.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#demo"
                className="px-8 py-3 text-base font-medium text-white bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/30 transition-shadow"
              >
                Try Demo
              </a>
              <a
                href="https://github.com/your-repo/flowsocial"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 text-base font-medium text-white/90 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
              >
                View on GitHub
              </a>
            </div>
          </motion.div>

          {/* HeroDemo - Centered below */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16"
          >
            <HeroDemo />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
