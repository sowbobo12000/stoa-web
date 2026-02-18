import { parseMessage, serializeMessage, type WebSocketMessage } from "./messages";
import { createReconnectStrategy } from "./reconnect";

export type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "reconnecting";

export interface WebSocketClient {
  connect: (token: string) => void;
  disconnect: () => void;
  subscribe: (symbols: string[]) => void;
  unsubscribe: (symbols: string[]) => void;
  send: (data: object) => void;
  onMessage: (callback: (msg: WebSocketMessage) => void) => () => void;
  onStatusChange: (callback: (status: ConnectionStatus) => void) => () => void;
  getStatus: () => ConnectionStatus;
}

export function createWebSocketClient(url: string): WebSocketClient {
  let ws: WebSocket | null = null;
  let status: ConnectionStatus = "disconnected";
  let currentToken: string | null = null;
  const messageListeners = new Set<(msg: WebSocketMessage) => void>();
  const statusListeners = new Set<(status: ConnectionStatus) => void>();
  const messageQueue: string[] = [];
  const reconnect = createReconnectStrategy({
    maxAttempts: 10,
    baseDelayMs: 1000,
    maxDelayMs: 30000,
  });

  function setStatus(newStatus: ConnectionStatus) {
    status = newStatus;
    statusListeners.forEach((cb) => cb(newStatus));
  }

  function flushQueue() {
    while (messageQueue.length > 0 && ws?.readyState === WebSocket.OPEN) {
      const msg = messageQueue.shift()!;
      ws.send(msg);
    }
  }

  function send(data: object) {
    const serialized = serializeMessage(data);
    if (ws?.readyState === WebSocket.OPEN) {
      ws.send(serialized);
    } else {
      messageQueue.push(serialized);
    }
  }

  function connect(token: string) {
    if (ws?.readyState === WebSocket.OPEN) return;

    currentToken = token;
    setStatus("connecting");

    try {
      ws = new WebSocket(`${url}?token=${token}`);
    } catch {
      setStatus("disconnected");
      return;
    }

    ws.onopen = () => {
      setStatus("connected");
      reconnect.reset();
      flushQueue();
    };

    ws.onmessage = (event) => {
      const msg = parseMessage(event.data);
      if (msg) {
        messageListeners.forEach((cb) => cb(msg));
      }
    };

    ws.onclose = (event) => {
      setStatus("disconnected");
      if (event.code !== 1000 && currentToken) {
        setStatus("reconnecting");
        reconnect.attempt(() => connect(currentToken!));
      }
    };

    ws.onerror = () => {
      // onerror is always followed by onclose, reconnect handled there
    };
  }

  function disconnect() {
    currentToken = null;
    reconnect.reset();
    ws?.close(1000, "User disconnect");
    ws = null;
    setStatus("disconnected");
  }

  function subscribe(symbols: string[]) {
    const channels = symbols.map((s) => `quote:${s}`);
    send({ action: "subscribe", channels });
  }

  function unsubscribe(symbols: string[]) {
    const channels = symbols.map((s) => `quote:${s}`);
    send({ action: "unsubscribe", channels });
  }

  function onMessage(callback: (msg: WebSocketMessage) => void) {
    messageListeners.add(callback);
    return () => {
      messageListeners.delete(callback);
    };
  }

  function onStatusChange(callback: (status: ConnectionStatus) => void) {
    statusListeners.add(callback);
    return () => {
      statusListeners.delete(callback);
    };
  }

  return {
    connect,
    disconnect,
    subscribe,
    unsubscribe,
    send,
    onMessage,
    onStatusChange,
    getStatus: () => status,
  };
}
