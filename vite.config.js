import { defineConfig } from 'vite'
import { cityMap } from './src/city.js'

export default defineConfig({
  plugins: [{
    name: 'static-city-map',
    transformIndexHtml(html) {
      return html.replace('<!-- city-map -->', cityMap)
    },
  }],
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
})
