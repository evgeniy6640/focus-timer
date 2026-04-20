import { access, copyFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const distDir = fileURLToPath(new URL('../dist/', import.meta.url))
const indexHtmlPath = path.join(distDir, 'index.html')
const notFoundHtmlPath = path.join(distDir, '404.html')
const noJekyllPath = path.join(distDir, '.nojekyll')

async function prepareGitHubPagesArtifacts() {
  await access(indexHtmlPath)
  await copyFile(indexHtmlPath, notFoundHtmlPath)
  await writeFile(noJekyllPath, '')
}

prepareGitHubPagesArtifacts()
  .then(() => {
    console.log('Prepared GitHub Pages artifacts in dist/.')
  })
  .catch((error) => {
    console.error('Failed to prepare GitHub Pages artifacts.', error)
    process.exitCode = 1
  })
