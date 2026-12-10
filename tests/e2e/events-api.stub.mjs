import http from 'node:http';

const port = 3101;
let responseMode = 'events';

const event = {
  id: 'stub-event',
  name: 'Stub Grill',
  location: 'Loopback Hall',
  banner_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
  tagline: 'Local stub event',
  country: 'Sweden',
  start_time: '2030-06-01T18:00:00Z',
  end_time: '2030-06-01T22:00:00Z',
};

const server = http.createServer((request, response) => {
  const url = new URL(request.url ?? '/', `http://127.0.0.1:${port}`);

  if (request.method === 'POST' && url.pathname === '/__test/failure') {
    responseMode = 'failure';
    response.writeHead(204);
    response.end();
    return;
  }

  if (request.method === 'POST' && url.pathname === '/__test/empty') {
    responseMode = 'empty';
    response.writeHead(204);
    response.end();
    return;
  }

  if (request.method === 'POST' && url.pathname === '/__test/reset') {
    responseMode = 'events';
    response.writeHead(204);
    response.end();
    return;
  }

  if (request.method === 'GET' && url.pathname === '/events') {
    if (responseMode === 'failure') {
      response.writeHead(503, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ error: 'service unavailable' }));
      return;
    }

    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify(responseMode === 'empty' ? [] : [event]));
    return;
  }

  response.writeHead(404, { 'content-type': 'application/json' });
  response.end(JSON.stringify({ error: 'not found' }));
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Events stub listening on http://127.0.0.1:${port}`);
});
