import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Stat polling avoids Windows EBUSY fs.watch locks on binary drops while still indexing new public/ files.
      usePolling: true,
      interval: 1000,
      awaitWriteFinish: {
        stabilityThreshold: 250,
        pollInterval: 100,
      },
    },
  },
})
