const http = require('http');
const handler = require('./api/index');

const PORT = process.env.PORT || 3000;

const server = http.createServer(handler);

server.listen(PORT, () => {
  console.log(`Completo Cart From Hell serving at http://localhost:${PORT}`);
});
