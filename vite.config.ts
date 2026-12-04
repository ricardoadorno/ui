/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  test: {
    projects: [{
      extends: true,
      plugins: [storybookTest({ initialGlobals: { theme: mode === 'stories-dark' ? 'dark' : 'light' } })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright(),
          instances: [{ browser: 'chromium' }],
        },
      },
    }],
  },
}))
