import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    'process.env': process.env
  },
  plugins: [vue()],
  resolve: {
    alias: {
      '@tailwindConfig': path.resolve(__dirname, 'tailwind.config.js'),
    },
  },
  optimizeDeps: {
    include: [
      '@tailwindConfig',
    ]
  },  
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
    }
  },
  // Proxy configuration ---- CORS problem
  server: {
    proxy: {
      // '/contextbroker': {
      //   target: 'http://context-broker.tlmat.sedimark.eu:9090/ngsi-ld/v1',
      //   changeOrigin: true, 
      //   rewrite: (path) => path.replace(/^\/contextbroker/, ''),
      // },
      '/processingserver': {
        target: 'http://10.10.0.206:4010/',
        rewrite: (path) => path.replace(/^\/processingserver/, ''),
      },
    },
  }
  // server: {
  //   cors: {
  //     origin: /^https?:\/\/(?:(?:[^:]+\.)?localhost|127\.0\.0\.1|10\.10\.0\.206|\[::1\])(?::\d+)?$/
  //   },
  // }
})
