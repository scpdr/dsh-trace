/**
 * Wrap a pre-bundled CommonJS file (lib/.client.raw.cjs) in the client-plugin
 * loader envelope. Useful in environments where esbuild's long-lived service
 * process cannot be spawned from Node, for example some sandboxed shells.
 *
 *   esbuild src/client/index.jsx --bundle --format=cjs ... --outfile=lib/.client.raw.cjs
 *   node scripts/wrap.mjs
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const raw = resolve(root, 'lib/.client.raw.cjs')
const outfile = resolve(root, 'lib/client.js')

const code = await readFile(raw, 'utf8')
const wrapped = [
  '/**',
  ' * dsh-trace — client bundle. Built by scripts/build.mjs; do not edit by hand.',
  ' */',
  'window.__ModuleLoader__.load({',
  '  id: "dsh-trace",',
  '  factory: (require) => {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  code,
  '    return module.exports;',
  '  },',
  '});',
  '',
].join('\n')

await mkdir(dirname(outfile), { recursive: true })
await writeFile(outfile, wrapped, 'utf8')
await rm(raw, { force: true })
console.log(`[dsh-trace] wrapped ${outfile} (${Buffer.byteLength(wrapped)} bytes)`)
