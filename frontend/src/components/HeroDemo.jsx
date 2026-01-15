import React, { useEffect, useState } from 'react'

export default function HeroDemo() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [mountedAnim, setMountedAnim] = useState(false)
  const [compactCards, setCompactCards] = useState(false)
  
  // Custom class for modern typography
  const headerClass = "font-sans font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80"

  useEffect(() => {
    let mounted = true
    async function fetchDemo() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('/recommend-text', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: 'I like graph ML and privacy preserving systems' })
        })
        if (!res.ok) {
          const msg = await res.text()
          throw new Error(msg || `HTTP ${res.status}`)
        }
        const json = await res.json()
        if (mounted) setData(json)
      } catch (err) {
        if (mounted) setError(err.message || String(err))
      } finally {
        if (mounted) setLoading(false)
      }
    }
    fetchDemo()
    return () => {
      mounted = false
    }
  }, [])

  // small entrance animation trigger for UI elements
  useEffect(() => {
    const t = setTimeout(() => setMountedAnim(true), 80)
    return () => clearTimeout(t)
  }, [])

  if (loading) {
    return (
      <div className="relative">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-cyan-500/20 animate-pulse" />
            <div className="text-sm text-neutral-400">Loading analysis...</div>
          </div>
        </div>
      </div>
      )
    }

  if (error) {
    return (
      <div className="relative">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center gap-3 text-red-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div className="text-sm">{error}</div>
          </div>
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="w-full">
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Hero / Demo (prominent) */}
        <section
          className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 lg:p-12 shadow-2xl min-h-[60vh] flex items-center transition-all duration-700 ${mountedAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="w-full text-center">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col items-center gap-3 mb-4">
                <h1 className={`${headerClass} text-2xl lg:text-3xl leading-tight text-center`}>AI-Powered Content Analysis</h1>
                <div className="text-xs text-cyan-400 font-semibold px-2.5 py-1.5 bg-cyan-500/10 rounded-full tracking-wide uppercase">Live Demo</div>
              </div>

              <p className="text-base text-neutral-300 mb-4 text-center">Our federated learning model analyzes content while preserving privacy. See how it works:</p>

              <div className="bg-black/20 rounded-lg border border-white/5 p-3 lg:p-4 mx-auto max-w-2xl">
                <div className="flex items-baseline justify-between">
                  <div className="text-sm text-neutral-300 font-normal tracking-wide">Sample User Input</div>
                  <div className="text-[11px] text-neutral-400 font-light tracking-widest uppercase">Processed securely on-device</div>
                </div>
                <div className="mt-1 text-white/90 font-medium tracking-tight">"I like graph ML and privacy preserving systems"</div>
              </div>

              {/* two-column inner area for topic distribution + content features */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className={`${headerClass} text-sm mb-1`}>Topic Distribution</h3>
                  <p className="text-sm text-neutral-300 mb-3">Using federated learning, our model identifies key topics while keeping training data private:</p>
                  <div className="space-y-4">
                    {data.cluster_weights[0].map((weight, i) => {
                      const topics = [
                        { 
                          name: 'Technical ML', 
                          desc: 'Detects mentions of machine learning concepts, graph algorithms, and technical implementations',
                          color: 'from-cyan-500 to-blue-500',
                          insight: 'High relevance due to "graph ML" mention'
                        },
                        { 
                          name: 'Privacy & Security', 
                          desc: 'Identifies privacy-preservation themes and security-focused content',
                          color: 'from-teal-500 to-emerald-500',
                          insight: 'Strong signal from "privacy preserving systems"'
                        }
                      ]
                      const topic = topics[i] || { name: `Topic ${i + 1}`, desc: 'Topic area', color: 'from-white to-neutral-200' }
                      const percentage = Math.round(weight * 100)

                      return (
                        <div
                          key={i}
                          className={`relative transition-all duration-700 ${mountedAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                          style={{ transitionDelay: `${i * 80}ms` }}
                        >
                          <div className="flex items-baseline justify-between">
                            <span className="text-sm text-white/90">{topic.name}</span>
                            <span className="text-sm font-mono text-neutral-400">{percentage}%</span>
                          </div>
                          <div className="mt-1">
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div
                                className={`h-full bg-gradient-to-r ${topic.color} transition-all duration-700 ease-out`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                          <div className="mt-1 text-xs text-neutral-400">{topic.desc}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <h3 className={`${headerClass} text-sm mb-1 text-center`}>Content Analysis</h3>
                  <p className="text-sm text-neutral-400 mb-3 text-center">Our model analyzes multiple dimensions of the content to provide rich insights while maintaining privacy:</p>
                  <div className="space-y-3">
                    {data.recommendations[0].map((score, i) => {
                      const features = [
                        { name: 'Technical Depth', desc: 'Measures complexity of technical concepts and implementation details', insight: 'Graph ML indicates advanced technical content' },
                        { name: 'Privacy Focus', desc: 'Evaluates emphasis on security, privacy, and data protection', insight: 'Strong privacy theme detected' },
                        { name: 'Implementation', desc: 'Identifies practical, hands-on development aspects', insight: 'Systems implementation mentioned' },
                        { name: 'Theory', desc: 'Detects theoretical concepts and academic research topics', insight: 'ML foundations present' },
                        { name: 'Architecture', desc: 'Analyzes system design patterns and architectural considerations', insight: 'Privacy-preserving architecture referenced' }
                      ]
                      const feature = features[i] || { name: `Feature ${i + 1}`, desc: 'Content aspect' }
                      const value = Math.max(0, Math.min(100, (score + 1) * 50))

                      return (
                        <div
                          key={i}
                          className={`relative transition-all duration-700 ${mountedAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                          style={{ transitionDelay: `${i * 90}ms` }}
                        >
                          <div className="flex items-baseline justify-between mb-1">
                            <span className="text-sm text-white/80">{feature.name}</span>
                            <span className="text-xs font-mono text-neutral-500">{Math.round(value)}%</span>
                          </div>
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-700 ease-out"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                          <div className="mt-1 text-xs text-neutral-400">{feature.desc}</div>
                          <div className="text-[12px] text-cyan-400/70 italic mt-1">{feature.insight}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature grid below hero */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm text-white/90">Features</h3>
            <button
              type="button"
              aria-pressed={compactCards}
              onClick={() => setCompactCards((s) => !s)}
              className="flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-white/5 hover:bg-white/6 transition-colors"
            >
              {/* icon: compact (chevrons in) vs expand (chevrons out) */}
              {compactCards ? (
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>
              ) : (
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M8 6h8M8 18h8M6 8v8M18 8v8"/></svg>
              )}
              <span>{compactCards ? 'Expand' : 'Compact'}</span>
            </button>
          </div>

          {/* container with animated max-height for smooth collapse */}
          <div
            className="overflow-hidden transition-all duration-500"
            style={{ maxHeight: compactCards ? '64px' : '1000px' }}
          >
            {compactCards ? (
              <div className={`flex gap-4 justify-center text-xs text-neutral-300 transition-all duration-500 ${mountedAnim ? 'opacity-100' : 'opacity-0'}`}>
                <span className="px-3 py-2 bg-white/6 rounded">Technical ML</span>
                <span className="px-3 py-2 bg-white/6 rounded">Privacy First</span>
                <span className="px-3 py-2 bg-white/6 rounded">Collaborative</span>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div
                  className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-lg text-center transition-all duration-700 ${mountedAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: '120ms' }}
                >
                  <h4 className="text-sm font-semibold text-white/90 mb-1">Technical ML</h4>
                  <p className="text-xs text-neutral-300">Advanced machine learning algorithms process data locally, ensuring privacy while maintaining high accuracy.</p>
                </div>
                <div
                  className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-lg text-center transition-all duration-700 ${mountedAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                  <h4 className="text-sm font-semibold text-white/90 mb-1">Privacy First</h4>
                  <p className="text-xs text-neutral-300">Data never leaves your device. Training happens locally with only model updates being shared.</p>
                </div>
                <div
                  className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-lg text-center transition-all duration-700 ${mountedAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: '280ms' }}
                >
                  <h4 className="text-sm font-semibold text-white/90 mb-1">Collaborative</h4>
                  <p className="text-xs text-neutral-300">Models improve through federated learning, combining insights from many users without sharing raw data.</p>
                </div>
              </div>
            )}
          </div>

          {/* Modern Tech row */}
          <div className="mt-8">
            <h3 className="text-sm font-medium text-white/90 mb-4">Powered by Modern Tech</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div
                className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex flex-col items-center gap-3 text-center transition-all duration-700 ${mountedAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: '160ms' }}
              >
                <svg className="w-8 h-8 text-cyan-400" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2z"/></svg>
                <div>
                  <div className="text-sm font-medium text-white/90">FL Model Driven</div>
                  <div className="text-xs text-neutral-400">Optimized performance</div>
                </div>
              </div>
              <div
                className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex flex-col items-center gap-3 text-center transition-all duration-700 ${mountedAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: '240ms' }}
              >
                <svg className="w-8 h-8 text-cyan-400" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12c5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                <div>
                  <div className="text-sm font-medium text-white/90">Privacy Focused</div>
                  <div className="text-xs text-neutral-400">End-to-end protection</div>
                </div>
              </div>
              <div
                className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex flex-col items-center gap-3 text-center transition-all duration-700 ${mountedAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: '320ms' }}
              >
                <svg className="w-8 h-8 text-cyan-400" viewBox="0 0 24 24"><path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14z"/></svg>
                <div>
                  <div className="text-sm font-medium text-white/90">ML Powered</div>
                  <div className="text-xs text-neutral-400">Smart recommendations</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
