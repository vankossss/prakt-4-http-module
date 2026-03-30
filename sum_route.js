const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const fullUrl = new URL(req.url, `http://localhost:${port}`);

  if (req.method === 'GET' && fullUrl.pathname === '/sum') {
    const aParam = fullUrl.searchParams.get('a');
    const bParam = fullUrl.searchParams.get('b');

    const a = parseFloat(aParam);
    const b = parseFloat(bParam);

    if (isNaN(a) || isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Invalid numbers' }));
      return;
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ sum: a + b }));
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);