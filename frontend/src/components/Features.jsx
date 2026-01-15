import React from 'react'
import { motion } from 'framer-motion'

const items = [
  { title: 'Federated by default', text: 'Models train across devices without centralizing raw data.' },
  { title: 'On-device intelligence', text: 'Personalization happens locally with privacy-preserving updates.' },
  { title: 'Smooth UX', text: 'Fluid interactions powered by modern web technologies.' },
]

export default function Features() {
  return (
    <section id="features" className="py-24 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {items.map((it, i) => (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center"
              >
                <h3 className="font-display text-xl font-bold text-white/90 mb-3">{it.title}</h3>
                <p className="text-neutral-300 leading-relaxed">{it.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
