#!/usr/bin/env node
// Servidor estático local que imita cleanUrls de Vercel. Uso: node scripts/serve.mjs [puerto]
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { join, extname, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PORT = Number(process.argv[2] || 4173)
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' }
const exists = (p) => stat(p).then((s) => s.isFile(), () => false)
createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/\/+$/, '') || '/'
  const base = join(ROOT, path)
  const file = [base, base + '.html', join(base, 'index.html')]
  let hit = null
  for (const f of file) if (f.startsWith(ROOT) && (await exists(f))) { hit = f; break }
  if (!hit) { res.writeHead(404); return res.end('404') }
  res.writeHead(200, { 'content-type': TYPES[extname(hit)] || 'application/octet-stream' })
  res.end(await readFile(hit))
}).listen(PORT, () => console.log(`http://localhost:${PORT}`))
