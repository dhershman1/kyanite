// Shows the example docs on this computer, a browser that is installed as a Flatpak
// can only open single files and would miss the styles
import fs from 'node:fs/promises'
import http from 'node:http'
import path from 'node:path'

const root = path.join(import.meta.dirname, '..', 'docs')
const port = Number(process.env.PORT ?? 8082)
const types = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
}

/**
 * Finds the file for a url, new URL already takes care of any `..` in it
 * @param {String} url The url of the request
 * @returns {String} The path of the file
 */
function toFile (url) {
  const { pathname } = new URL(url, 'http://localhost')

  return path.join(root, pathname === '/' ? 'index.html' : pathname)
}

const server = http.createServer((req, res) => {
  const file = toFile(req.url)

  fs.readFile(file)
    .then(data => {
      // Never cached, so a rebuild shows up with a normal refresh
      res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' })
      res.end(data)
    })
    .catch(() => {
      res.writeHead(404, { 'content-type': 'text/plain' })
      res.end('Not found')
    })
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Docs are at http://kyanite.localhost:${port}`)
})
