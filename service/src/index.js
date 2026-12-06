const http = require('node:http');

const { createServer } = require('./server');
const { peerProxy } = require('./websocket/peerProxy');
const { createUpdateHub } = require('./websocket/updateHub');

const port = process.argv.length > 2 ? process.argv[2] : 4000;
const updates = createUpdateHub();
const app = createServer(updates);
const httpServer = http.createServer(app);

peerProxy(httpServer, updates);

httpServer.listen(port, () => console.log(`Listening on port ${port}...`));
