import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Bundled for the prerender step, because Node can't import it as is.
  ssr: { noExternal: ['react-vertical-timeline-component', 'maath'] },
})
