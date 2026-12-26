import { build, context } from 'esbuild'
import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outfile = resolve(root, 'lib/client.js')
const watch = process.argv.includes('--watch')

/**
 * The host half is plain ESM and needs no bundling. Keep the published
 * lib/index.js in lockstep with src/index.js — package.json points at lib/.
 */
async function buildHost() {
  const from = resolve(root, 'src/index.js')
  const to = resolve(root, 'lib/index.js')
  await mkdir(dirname(to), { recursive: true })
  await copyFile(from, to)
  console.log(`[dsh-agent-ops] copied ${to}`)
}

/**
 * Wrap the esbuild CommonJS output in the loader envelope DSH uses for client
 * plugins. React is external so the page supplies its single React instance.
 */
function envelope(code) {
  return [
    '/**',
    ' * dsh-agent-ops — client bundle. Built by scripts/build.mjs; do not edit by hand.',
    ' */',
    'window.__ModuleLoader__.load({',
    '  id: "dsh-agent-ops",',
    '  factory: (require) => {',
    '    var module = { exports: {} };',
    '    var exports = module.exports;',
    code,
    '    return module.exports;',
    '  },',
    '});',
    '',
  ].join('\n')
}

const options = {
  absWorkingDir: root,
  entryPoints: ['src/client/index.jsx'],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  jsx: 'automatic',
  charset: 'utf8',
  legalComments: 'none',
  external: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime'],
  logLevel: 'info',
  plugins: [{
    name: 'dsh-client-envelope',
    setup(build) {
      build.onEnd(async (result) => {
        if (result.errors.length > 0 || result.outputFiles.length === 0) return
        await mkdir(dirname(outfile), { recursive: true })
        await writeFile(outfile, envelope(result.outputFiles[0].text), 'utf8')
        console.log(`[dsh-agent-ops] built ${outfile}`)
      })
    },
  }],
}

await buildHost()

if (watch) {
  const ctx = await context(options)
  await ctx.watch()
  console.log('[dsh-agent-ops] watching src/client …')
} else {
  await build(options)
}
