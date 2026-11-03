import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Bundle dependencies into the prerender build so Node doesn't have to resolve their ESM/CJS quirks.
  ssr: { noExternal: true },
  build: {
    rollupOptions: {
      output: {
        // Long-lived vendor chunks cache separately from app code.
        manualChunks: (id) => {
          if (!id.includes('node_modules')) return
          if (id.includes('gsap') || id.includes('lenis')) return 'anim'
          if (id.includes('motion') || id.includes('framer')) return 'motion'
          if (id.includes('react')) return 'react'
        },
      },
    },
  },
})
