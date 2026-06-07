import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'inject-css-import',
      generateBundle(_, bundle) {
        for (const name in bundle) {
          const chunk = bundle[name]
          if (chunk.type === 'chunk' && name.endsWith('.es.js')) {
            const cssName = Object.keys(bundle).find(k => k.endsWith('.css'))
            if (cssName) {
              chunk.code = `import './${cssName}';\n${chunk.code}`
            }
          }
        }
      },
    },
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'MyUiLib',
      fileName: () => 'wshisbadboy-ui-lib.es.js',
      cssFileName: 'wshisbadboy-ui-lib',
    },
    rollupOptions: {
      external: ['vue'],
      output: [
        {
          format: 'es',
          entryFileNames: 'wshisbadboy-ui-lib.es.js',
          exports: 'named',
        },
        {
          format: 'umd',
          name: 'MyUiLib',
          entryFileNames: 'wshisbadboy-ui-lib.umd.js',
          exports: 'named',
          globals: { vue: 'Vue' },
        },
      ],
    },
  },
})
