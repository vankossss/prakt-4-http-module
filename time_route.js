const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/time') {
    const responseData = {
      now: new Date().toISOString()
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    
    res.end(JSON.stringify(responseData));
  } 
  else if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Manual HTTP Router');
  } 
  else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});