/**
 * Copyright (c) 2025 甘智斌
 * 
 * Shadow-Time (流影时光) is licensed under Mulan PSL v2.
 * You can use this software according to the terms and conditions of the Mulan PSL v2.
 * You may obtain a copy of Mulan PSL v2 at:
 *         http://license.coscl.org.cn/MulanPSL2
 * 
 * THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
 * EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
 * MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
 * See the Mulan PSL v2 for more details.
 * 
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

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

