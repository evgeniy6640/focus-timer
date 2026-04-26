import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { existsSync } from 'node:fs'
import path from 'path'

function normalizeBase(basePath: string): string {
  if (basePath === '/') {
    return basePath
  }

  const withLeadingSlash = basePath.startsWith('/') ? basePath : `/${basePath}`
  return withLeadingSlash.endsWith('/')
    ? withLeadingSlash
    : `${withLeadingSlash}/`
}

function resolveGitHubPagesBase(): string {
  const hasCustomDomain = existsSync(path.resolve(__dirname, 'public', 'CNAME'))
  const explicitBasePath = process.env.PAGES_BASE_PATH?.trim()
  if (explicitBasePath && !hasCustomDomain) {
    return normalizeBase(explicitBasePath)
  }

  if (process.env.GITHUB_ACTIONS !== 'true') {
    return '/'
  }

  if (hasCustomDomain) {
    return '/'
  }

  const repository = process.env.GITHUB_REPOSITORY
  if (!repository) {
    return '/'
  }

  const [owner, repo] = repository.split('/')
  if (!owner || !repo) {
    return '/'
  }

  if (repo.toLowerCase() === `${owner.toLowerCase()}.github.io`) {
    return '/'
  }

  return `/${repo}/`
}

// https://vite.dev/config/
export default defineConfig({
  base: resolveGitHubPagesBase(),
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
