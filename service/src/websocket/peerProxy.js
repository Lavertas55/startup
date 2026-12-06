const { WebSocketServer } = require('ws');

function peerProxy(httpServer, updates) {
    const socketServer = new WebSocketServer({ 
        server: httpServer,
        maxPayload: 1024,
    });

    socketServer.on('connection', (socket) => {
        socket.subscriptions = new Set();
        socket.isAlive = true;

        socket.on('message', function message(data) {
            let msg;

            try {
                msg = JSON.parse(data.toString());
            } catch {
                socket.close(1007, 'Invalid JSON');
                return;
            }

            if (!msg || typeof msg !== 'object' || Array.isArray(msg)) {
                socket.close(1008, 'Invalid subscription');
                return;
            }

            if (msg.type === 'unsubscribe') {
                updates.unsubscribe(socket);
                return;
            }

            if (msg.type !== 'subscribe' || !updates.subscribe(socket, msg.entity, msg.id)) {
                socket.close(1008, 'Invalid subscription');
            }
        });

        socket.on('pong', () => {
            socket.isAlive = true;
        });

        socket.on('close', () => {
            updates.unsubscribe(socket);
        });

        socket.on('error', (error) => {
            console.error('WebSocket error:', error);
        });
    });

    const heartbeat = setInterval(() => {
        socketServer.clients.forEach(function each(client) {
            if (client.isAlive === false) return client.terminate();

            client.isAlive = false;
            client.ping();
        });
    }, 10_000);

    heartbeat.unref();

    return () => {
        clearInterval(heartbeat);
        socketServer.clients.forEach((client) => client.terminate());
        socketServer.close();
    };
}

module.exports = { peerProxy };
