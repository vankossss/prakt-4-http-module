const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const fullUrl = new URL(req.url, `http://localhost:${port}`);

  if (req.method === 'GET' && fullUrl.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Manual HTTP Router');
  } else if (req.method === 'GET' && fullUrl.pathname === '/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ now: new Date().toISOString() }));
  } else if (req.method === 'GET' && fullUrl.pathname === '/echo') {
    const msg = fullUrl.searchParams.get('msg') || '';
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(msg);
  } else if (req.method === 'GET' && fullUrl.pathname === '/sum') {
    const a = parseFloat(fullUrl.searchParams.get('a'));
    const b = parseFloat(fullUrl.searchParams.get('b'));

    if (isNaN(a) || isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Invalid numbers' }));
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ sum: a + b }));
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(port);