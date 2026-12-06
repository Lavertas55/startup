const allowedEntities = new Set(['course', 'student', 'contact']);
const getPoolKey = (entity, id) => `${entity}:${id}`;

function createUpdateHub() {
    const subscriberPools = new Map();

    function unsubscribe(socket) {
        for (const key of socket.subscriptions) {
            const pool = subscriberPools.get(key);
            if (!pool) continue;

            pool.delete(socket);
            if (pool.size === 0) subscriberPools.delete(key);
        }

        socket.subscriptions.clear();
    }

    return {
        subscribe(socket, entity, id) {
            if (!allowedEntities.has(entity)) return false;
            if (typeof id !== 'string' || id.length === 0 || id.length > 128) return false;

            const key = getPoolKey(entity, id);
            if (socket.subscriptions.has(key)) return true;

            // A socket represents one page, so switching entities replaces its subscription.
            unsubscribe(socket);

            if (!subscriberPools.has(key)) subscriberPools.set(key, new Set());
            subscriberPools.get(key).add(socket);
            socket.subscriptions.add(key);
            return true;
        },

        unsubscribe,

        publish(entity, id) {
            if (!allowedEntities.has(entity) || typeof id !== 'string' || id.length === 0) return;

            const pool = subscriberPools.get(getPoolKey(entity, id));
            if (!pool) return;

            const message = JSON.stringify({ type: 'changed', entity, id });
            for (const socket of pool) {
                if (socket.readyState === 1) socket.send(message);
            }
        }
    };
}

module.exports = { createUpdateHub };
