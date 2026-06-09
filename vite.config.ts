import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import AntdResolver from 'unplugin-auto-import-antd'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    AutoImport({
      dts: 'src/auto-imports.d.ts',
      resolvers: [AntdResolver()],
    }),
  ],
})
