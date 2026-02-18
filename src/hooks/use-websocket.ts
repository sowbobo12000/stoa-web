"use client";

import { useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import {
  createWebSocketClient,
  type WebSocketClient,
  type ConnectionStatus,
} from "@/lib/ws/client";
import { useWebSocketStore } from "@/stores/websocket-store";
import { WS_URL } from "@/lib/constants";

let sharedClient: WebSocketClient | null = null;

function getSharedClient(): WebSocketClient {
  if (!sharedClient) {
    sharedClient = createWebSocketClient(WS_URL);
  }
  return sharedClient;
}

export function useWebSocket() {
  const { data: session } = useSession();
  const setStatus = useWebSocketStore((s) => s.setStatus);
  const clientRef = useRef(getSharedClient());

  useEffect(() => {
    const client = clientRef.current;
    const token = (session as { accessToken?: string })?.accessToken;
    if (!token) return;

    client.connect(token);

    const unsubStatus = client.onStatusChange((status: ConnectionStatus) => {
      setStatus(status);
    });

    return () => {
      unsubStatus();
    };
  }, [session, setStatus]);

  return clientRef.current;
}
