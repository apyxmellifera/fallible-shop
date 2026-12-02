import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/tests/unit/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}', 'src/tests/unit/**/*.test.{ts,tsx}'],
      css: false,
    },
  })
)