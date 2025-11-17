let socket: WebSocket | null = null;

export function connectRealtime() {
  if (socket) return socket;
  socket = new WebSocket(process.env.NEXT_PUBLIC_WS_URL ?? 'ws://localhost:4000/realtime');
  return socket;
}

