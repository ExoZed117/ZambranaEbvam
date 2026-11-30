import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Older browsers too: Vite's default would leave phones older than iOS 16 with a blank page.
const browsers = ['es2019', 'chrome80', 'edge80', 'firefox78', 'safari13']

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: browsers,
    cssTarget: browsers,
  },
})
