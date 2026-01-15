import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { recommendFromText } from '../lib/api'

export default function Demo() {
  const [text, setText] = useState('I like graph ML and privacy preserving systems')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const onRun = async () => {
    setLoading(true); setError(null)
    try {
      const data = await recommendFromText(text)
      setResult(data)
    } catch (e) {
      setError(e.message || 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="demo" className="py-24 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="font-display text-xl font-bold">Try the model</h3>
            <p className="text-neutral-300 mt-2">Enter a short description. Client tokenization is simulated for demo.</p>
            <textarea
              className="mt-4 w-full h-36 bg-black/40 rounded-xl border border-white/10 p-3 outline-none text-white placeholder:text-neutral-500 resize-none"
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Enter your text here..."
            />
            <button
              onClick={onRun}
              disabled={loading || !text.trim()}
              className="mt-4 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Analyzing…' : 'Get recommendations'}
            </button>
            {error && (
              <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[400px]"
          >
            <h3 className="font-display text-xl font-bold mb-4">Analysis Results</h3>
            
            {loading && (
              <div className="flex items-center gap-3 mt-8">
                <div className="w-5 h-5 rounded-full bg-cyan-500/20 animate-pulse" />
                <div className="text-sm text-neutral-400">Processing your text...</div>
              </div>
            )}

            {!result && !loading && (
              <div className="text-neutral-400 mt-8 text-center py-12">
                <p>Enter text and click "Get recommendations" to see analysis results.</p>
              </div>
            )}

            {result && !loading && (
              <div className="space-y-6 mt-4">
                {/* Topic Distribution */}
                <div>
                  <div className="flex items-baseline justify-between mb-3">
                    <h4 className="font-display text-sm font-bold text-white/90">Topic Distribution</h4>
                    <span className="text-[11px] text-neutral-500 uppercase tracking-wider">ML Insights</span>
                  </div>
                  <div className="space-y-3">
                    {result.cluster_weights && result.cluster_weights[0] && result.cluster_weights[0].map((weight, i) => {
                      const topics = [
                        { 
                          name: 'Technical ML', 
                          desc: 'Machine learning concepts, algorithms, and technical implementations',
                          color: 'from-cyan-500 to-blue-500'
                        },
                        { 
                          name: 'Privacy & Security', 
                          desc: 'Privacy-preservation themes and security-focused content',
                          color: 'from-teal-500 to-emerald-500'
                        },
                        { 
                          name: 'General Content', 
                          desc: 'Other content themes and topics',
                          color: 'from-purple-500 to-pink-500'
                        },
                        { 
                          name: 'Social & Network', 
                          desc: 'Social network interactions and community content',
                          color: 'from-orange-500 to-red-500'
                        },
                        { 
                          name: 'Business & Strategy', 
                          desc: 'Business models, strategies, and organizational content',
                          color: 'from-indigo-500 to-purple-500'
                        }
                      ]
                      const topic = topics[i] || { 
                        name: `Topic ${i + 1}`, 
                        desc: 'Content topic area',
                        color: 'from-white/60 to-neutral-400'
                      }
                      const percentage = Math.round(weight * 100)
                      
                      return (
                        <div key={i} className="relative">
                          <div className="flex items-baseline justify-between mb-1.5">
                            <span className="font-display text-sm font-semibold text-white/90">{topic.name}</span>
                            <span className="text-sm font-mono text-neutral-400">{percentage}%</span>
                          </div>
                          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <div
                              className={`h-full bg-gradient-to-r ${topic.color} transition-all duration-700 ease-out`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <div className="mt-1 text-xs text-neutral-400">{topic.desc}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Content Features */}
                <div className="border-t border-white/10 pt-6">
                  <div className="flex items-baseline justify-between mb-3">
                    <h4 className="font-display text-sm font-bold text-white/90">Content Features</h4>
                    <span className="text-[11px] text-neutral-500 uppercase tracking-wider">Semantic Analysis</span>
                  </div>
                  <div className="space-y-3">
                    {result.recommendations && result.recommendations[0] && result.recommendations[0].map((score, i) => {
                      const features = [
                        { name: 'Technical Depth', desc: 'Complexity of technical concepts' },
                        { name: 'Privacy Focus', desc: 'Security and privacy emphasis' },
                        { name: 'Implementation', desc: 'Practical application aspects' },
                        { name: 'Theory', desc: 'Academic/research concepts' },
                        { name: 'Architecture', desc: 'System design patterns' }
                      ]
                      const feature = features[i] || { 
                        name: `Feature ${i + 1}`, 
                        desc: 'Content aspect'
                      }
                      const value = Math.max(0, Math.min(100, (score + 1) * 50))
                      
                      return (
                        <div key={i} className="relative">
                          <div className="flex items-baseline justify-between mb-1.5">
                            <span className="font-display text-sm font-semibold text-white/80">{feature.name}</span>
                            <span className="text-xs font-mono text-neutral-500">{Math.round(value)}%</span>
                          </div>
                          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-700 ease-out"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                          <div className="mt-1 text-xs text-neutral-400">{feature.desc}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
