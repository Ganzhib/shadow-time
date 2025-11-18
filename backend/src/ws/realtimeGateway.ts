import type { Server } from 'http';
import { WebSocketServer } from 'ws';
import type { WebSocket } from 'ws';

type Client = {
  id: string;
};

const clients = new Map<WebSocket, Client>();

export function initRealtimeGateway(server: Server) {
  const wss = new WebSocketServer({ server, path: '/realtime' });

  wss.on('connection', (socket) => {
    const id = crypto.randomUUID();
    clients.set(socket, { id });

    socket.send(JSON.stringify({ type: 'welcome', id }));

    socket.on('message', (payload) => {
      // Echo for now, will later forward diary updates
      socket.send(payload.toString());
    });

    socket.on('close', () => {
      clients.delete(socket);
    });
  });
}

export function broadcast(event: unknown) {
  const payload = JSON.stringify(event);
  for (const socket of clients.keys()) {
    socket.send(payload);
  }
}

