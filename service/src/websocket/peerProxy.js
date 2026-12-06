const { WebSocketServer } = require('ws');

const subscriberPools = new Map();
const allowedEntities = new Set(['course', 'student', 'contact']);
const getPoolKey = (type, id) => `${type}:${id}`;

function subscribe(socket, entityType, id) {
    if (!allowedEntities.has(entityType)) return false;
    if (typeof id !== 'string' || id.length === 0 || id.length > 128) return false;

    const key = getPoolKey(entityType, id);

    if (socket.subscriptions.has(key)) return true;

    // A socket represents one page, so switching entities replaces its current subscription.
    unsubscribe(socket);

    if (!subscriberPools.has(key)) subscriberPools.set(key, new Set());

    subscriberPools.get(key).add(socket);
    socket.subscriptions.add(key);
    return true;
}

function unsubscribe(socket) {
    for (const key of socket.subscriptions) {
        const pool = subscriberPools.get(key);
        if (!pool) continue;

        pool.delete(socket);
        if (pool.size === 0) subscriberPools.delete(key);
    }

    socket.subscriptions.clear();
}

function peerProxy(httpServer) {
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
                unsubscribe(socket);
                return;
            }

            if (msg.type !== 'subscribe' || !subscribe(socket, msg.entity, msg.id)) {
                socket.close(1008, 'Invalid subscription');
            }
        });

        socket.on('pong', () => {
            socket.isAlive = true;
        });

        socket.on('close', () => {
            unsubscribe(socket);
        })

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
