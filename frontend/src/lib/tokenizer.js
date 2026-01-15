// Not a real NLP tokenizer. Demo only.
// Maps words to pseudo IDs via a hash. Truncates/pads to maxLen.
export function simpleTokenizer(text, maxLen = 64) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean)
  const ids = words.map(w => Math.abs(hash32(w)) % 30000)
  const truncated = ids.slice(0, maxLen)
  const padLen = Math.max(0, maxLen - truncated.length)
  const input_ids = truncated.concat(Array(padLen).fill(0))
  const attention_mask = Array(truncated.length).fill(1).concat(Array(padLen).fill(0))
  return { input_ids, attention_mask }
}

function hash32(str) {
  let h = 2166136261 >>> 0
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h | 0
}
