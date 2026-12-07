import React from 'react';

const WebSocketContext = React.createContext(null);

export function createWebSocketClient() {
    let socket = null;
    let removeSocketListeners = null;
    let activeSubscription = null;

    function sendSubscription(subscription) {
        if (!socket || socket.readyState !== WebSocket.OPEN) return;

        socket.send(JSON.stringify({
            type: 'subscribe',
            entity: subscription.entity,
            id: subscription.id
        }));
    }

    function connect() {
        if (socket && (socket.readyState === WebSocket.CONNECTING || socket.readyState === WebSocket.OPEN)) {
            return;
        }

        const socketUrl = new URL('/ws', window.location.href);
        socketUrl.protocol = socketUrl.protocol === 'https:' ? 'wss:' : 'ws:';
        const connection = new WebSocket(socketUrl.toString());
        socket = connection;

        function handleOpen() {
            if (socket === connection && activeSubscription) {
                sendSubscription(activeSubscription);
            }
        }

        function handleMessage(event) {
            if (socket !== connection || !activeSubscription) return;

            let message;
            try {
                message = JSON.parse(event.data);
            } catch {
                return;
            }

            const matchesSubscription = message.entity === activeSubscription.entity &&
                (message.id === activeSubscription.id ||
                    (activeSubscription.id === '*' &&
                        ['course', 'student'].includes(activeSubscription.entity)));

            if (message.type === 'changed' && matchesSubscription) {
                activeSubscription.onChange(message);
            }
        }

        function handleError(event) {
            if (socket === connection) activeSubscription?.onError?.(event);
        }

        function handleClose() {
            removeListeners();
            if (socket === connection) {
                socket = null;
                removeSocketListeners = null;
            }
        }

        function removeListeners() {
            connection.removeEventListener('open', handleOpen);
            connection.removeEventListener('message', handleMessage);
            connection.removeEventListener('error', handleError);
            connection.removeEventListener('close', handleClose);
        }

        connection.addEventListener('open', handleOpen);
        connection.addEventListener('message', handleMessage);
        connection.addEventListener('error', handleError);
        connection.addEventListener('close', handleClose);
        removeSocketListeners = removeListeners;
    }

    function disconnect() {
        const connection = socket;
        socket = null;
        activeSubscription = null;

        if (!connection) return;

        removeSocketListeners?.();
        removeSocketListeners = null;
        connection.close();
    }

    function subscribe(entity, id, onChange, onError) {
        const subscription = { entity, id, onChange, onError };
        activeSubscription = subscription;
        sendSubscription(subscription);

        return () => {
            if (activeSubscription !== subscription) return;

            activeSubscription = null;
            if (socket?.readyState === WebSocket.OPEN) {
                socket.send(JSON.stringify({ type: 'unsubscribe' }));
            }
        };
    }

    return { connect, disconnect, subscribe };
}

export function WebSocketProvider({ authenticated, children }) {
    const [client] = React.useState(createWebSocketClient);

    React.useEffect(() => {
        if (!authenticated) {
            client.disconnect();
            return undefined;
        }

        client.connect();
        return () => client.disconnect();
    }, [authenticated, client]);

    return (
        <WebSocketContext value={authenticated ? client : null}>
            {children}
        </WebSocketContext>
    );
}

export function useWebSocketSubscription(entity, id, onChange, onError) {
    const client = React.use(WebSocketContext);

    React.useEffect(() => {
        if (!client || !id) return undefined;
        return client.subscribe(entity, id, onChange, onError);
    }, [client, entity, id, onChange, onError]);
}
