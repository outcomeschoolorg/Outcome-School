import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.resolve('dist');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(
    new URL(req.url, 'http://localhost').pathname
  );

  const safePath = path.resolve(DIST_DIR, `.${pathname}`);

  if (!safePath.startsWith(DIST_DIR + path.sep) &&
      safePath !== path.join(DIST_DIR, 'index.html')) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  const filePath =
    fs.existsSync(safePath) && fs.statSync(safePath).isFile()
      ? safePath
      : path.join(DIST_DIR, 'index.html');

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end('File not found');
    }

    const contentType =
      mimeTypes[path.extname(filePath)] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Application running on port ${PORT}`);
});
