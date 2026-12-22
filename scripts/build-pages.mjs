import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'

// Reuse the client build's CSS, hashed entry point, environment and React components.
// Keep the Node-only renderer out of the public directory.
await build({
  publicDir: false,
  build: {
    ssr: 'src/prerender.tsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
    rolldownOptions: { output: { entryFileNames: 'prerender.mjs' } },
  },
})
const { renderPages } = await import('../dist-ssr/prerender.mjs')
const shell = await readFile('dist/index.html', 'utf8')
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const root = '<div id="root"></div>'
assert(shell.includes(root) && shell.includes('<title>'), 'Page template changed')
for (const { path, url, head, body } of renderPages()) {
  assert(sitemap.includes('<loc>' + url + '</loc>'), 'Page missing from sitemap: ' + url)
  assert.equal(body.match(/<h1\b/g)?.length, 1, 'Expected a single heading on ' + path)
  assert(body.includes('<main') && body.includes('href='), 'Expected static content on ' + path)
  // A replacement string could interpret dollar signs in YouTube titles as substitutions.
  const html = shell.replace(/<title>.*?<\/title>/, () => head)
    .replace(root, () => '<div id="root">' + body + '</div>')
  const directory = 'dist' + path
  await mkdir(directory, { recursive: true })
  await writeFile(directory + '/index.html', html)
  console.log('Generated ' + url)
}
