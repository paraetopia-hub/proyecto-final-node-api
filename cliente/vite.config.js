import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Puerto fijo: la API solo permite CORS desde http://localhost:5173, así que si Vite
  // saltara a 5174 en silencio la app dejaría de cargar la lista.
  server: {
    port: 5173,
    strictPort: true,
  },
})
