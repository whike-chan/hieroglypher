import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, sep, extname } from 'node:path'

const docsRoot = resolve('../docs')
const prototypeRoot = resolve('../prototype')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2' }
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const isPrototype = path.startsWith('/prototype/')
    const root = isPrototype ? prototypeRoot : docsRoot
    const relativePath = isPrototype ? path.slice('/prototype'.length) : path
    let file = resolve(root, '.' + relativePath)
    if (file !== root && !file.startsWith(root + sep)) throw new Error('Invalid path')
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html')
    const body = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}).listen(4173, '127.0.0.1')
