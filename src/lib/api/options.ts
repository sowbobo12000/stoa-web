import { apiClient } from "./client";
import { ApiResponse } from "@/types/api";
import { OptionsChain } from "@/types/stock";

export interface UnusualActivity {
  symbol: string;
  type: "call" | "put";
  strike: number;
  expiration: string;
  volume: number;
  open_interest: number;
  volume_oi_ratio: number;
  premium: number;
  sentiment: "bullish" | "bearish";
}

export interface UnusualActivityResponse {
  symbol: string;
  unusual_activity: UnusualActivity[];
}

export interface OptionsChainParams {
  expiration?: string;
  type?: "all" | "call" | "put";
  moneyness?: string;
  min_strike?: number;
  max_strike?: number;
  min_volume?: number;
}

export interface UnusualActivityParams {
  min_volume_oi_ratio?: number;
  min_premium?: number;
  type?: "all" | "call" | "put";
  sentiment?: "bullish" | "bearish";
}

export const optionsApi = {
  getOptionsChain: async (
    symbol: string,
    params?: OptionsChainParams
  ): Promise<ApiResponse<OptionsChain>> => {
    const searchParams = new URLSearchParams();
    if (params?.expiration) searchParams.set("expiration", params.expiration);
    if (params?.type) searchParams.set("type", params.type);
    if (params?.moneyness) searchParams.set("moneyness", params.moneyness);
    if (params?.min_strike !== undefined)
      searchParams.set("min_strike", params.min_strike.toString());
    if (params?.max_strike !== undefined)
      searchParams.set("max_strike", params.max_strike.toString());
    if (params?.min_volume !== undefined)
      searchParams.set("min_volume", params.min_volume.toString());

    const query = searchParams.toString();
    const url = `/stocks/${symbol}/options/chain${query ? `?${query}` : ""}`;
    return apiClient.get<ApiResponse<OptionsChain>>(url);
  },

  getUnusualActivity: async (
    symbol: string,
    params?: UnusualActivityParams
  ): Promise<ApiResponse<UnusualActivityResponse>> => {
    const searchParams = new URLSearchParams();
    if (params?.min_volume_oi_ratio !== undefined)
      searchParams.set(
        "min_volume_oi_ratio",
        params.min_volume_oi_ratio.toString()
      );
    if (params?.min_premium !== undefined)
      searchParams.set("min_premium", params.min_premium.toString());
    if (params?.type) searchParams.set("type", params.type);
    if (params?.sentiment) searchParams.set("sentiment", params.sentiment);

    const query = searchParams.toString();
    const url = `/stocks/${symbol}/options/unusual${query ? `?${query}` : ""}`;
    return apiClient.get<ApiResponse<UnusualActivityResponse>>(url);
  },
};
