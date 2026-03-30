const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const fullUrl = new URL(req.url, `http://localhost:${port}`);
  
  if (req.method === 'GET' && fullUrl.pathname === '/echo') {
    const msg = fullUrl.searchParams.get('msg') || '';
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(msg);
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);