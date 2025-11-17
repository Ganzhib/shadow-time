import ReconnectingWebSocket from 'reconnecting-websocket';

let socket: ReconnectingWebSocket | null = null;

export function connectRealtime() {
  if (socket) return socket;

  socket = new ReconnectingWebSocket('ws://localhost:4000/realtime');
  return socket;
}

