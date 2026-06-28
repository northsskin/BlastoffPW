import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use relative asset paths in the build output. This keeps the site working
  // when it's served from a sub-path (e.g. user.github.io/blastoff/) or a
  // static host that isn't the domain root — the most common cause of a blank
  // white page after `npm run build`. Has no downside when hosted at the root.
  base: './',
})
