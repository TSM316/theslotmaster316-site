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
// Inline the small Vite stylesheet in each prerendered page. Keep the hashed
// CSS link if the bundle grows or a future build splits it into multiple files.
const template = await readFile('dist/index.html', 'utf8')
const styles = [...template.matchAll(/<link rel="stylesheet"[^>]* href="(\/assets\/[^"]+\.css)"[^>]*>/g)]
let shell = template
if (styles.length === 1) {
  const [tag, href] = styles[0]
  const css = await readFile('dist' + href, 'utf8')
  if (Buffer.byteLength(css) <= 64 * 1024 && !/<\/style/i.test(css)) {
    shell = template.replace(tag, () => '<style>' + css + '</style>')
  }
}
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
