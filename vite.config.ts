import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = env.API_PROXY_TARGET || 'http://localhost:8080'

  return {
    plugins: [vue()],
    server: {
      // バックエンドはCORS未対応のため、開発時はプロキシ経由で /v1 を中継する
      proxy: { '/v1': { target: apiTarget, changeOrigin: true } },
    },
  }
})
