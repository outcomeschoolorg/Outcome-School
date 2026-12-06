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
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(
    new URL(req.url, `http://${req.headers.host}`).pathname
  );

  const requestedPath = path.resolve(
    DIST_DIR,
    `.${pathname}`
  );

  if (!requestedPath.startsWith(DIST_DIR + path.sep) &&
      requestedPath !== path.join(DIST_DIR, 'index.html')) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  const filePath = fs.existsSync(requestedPath) &&
    fs.statSync(requestedPath).isFile()
    ? requestedPath
    : path.join(DIST_DIR, 'index.html');

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      return res.end('Unable to load application');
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
