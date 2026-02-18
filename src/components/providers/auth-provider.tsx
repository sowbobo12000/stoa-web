"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { apiClient } from "@/lib/api/client";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();

  useEffect(() => {
    apiClient.setTokenProvider(() => (session as any)?.accessToken ?? null);
  }, [session]);

  return <>{children}</>;
}
