import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config tuned for development proxying and production build into the
// backend's `api/static` folder so Flask can serve the built SPA.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy API requests to the Flask backend during dev so the frontend can
    // use relative URLs.
    proxy: {
      '/recommend': 'http://localhost:5005',
      '/recommend-text': 'http://localhost:5005'
    }
  },
  // When building for production, emit files into the backend static folder
  // and set base to /static/ so assets are referenced correctly from the
  // Flask-served index.html.
  build: {
    outDir: '../api/static',
    emptyOutDir: true,
    assetsDir: 'assets'
  },
  define: {
    // Leave API base empty by default so the app uses relative paths in prod.
    __API_BASE__: JSON.stringify(process.env.VITE_API_BASE || '')
  },
  base: '/static/'
})
