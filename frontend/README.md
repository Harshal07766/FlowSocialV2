# FlowSocial Frontend

React + Vite + Tailwind + Framer Motion landing + demo hook for Flask backend.

## Quick start
1. `npm i`
2. Copy `.env.example` to `.env` and set `VITE_API_BASE` to your backend URL.
3. `npm run dev`

## Build
`npm run build` then serve `dist/` or deploy to Vercel/Netlify.

## API contract
POST `${VITE_API_BASE}/recommend` with:
```json
{ "input_ids": [int...], "attention_mask": [int...] }
```
Returns:
```json
{ "recommendations": [[...]], "clusters": [[...]] }
```
