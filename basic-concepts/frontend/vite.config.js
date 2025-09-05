import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({

  // This is only done to serve using vite server only NOT nginx or any other proxy server
  // In production this should be handled by nginx or any other proxy server like Caddy!

  server:{
    host:'0.0.0.0',
    port:5173,
    open:true
  },
  
  plugins: [react()],
})
