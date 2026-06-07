import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  root: resolve(__dirname, 'playground'),
  resolve: {
    alias: {
      'my-ui-lib': resolve(__dirname, 'src'),
    },
  },
})
