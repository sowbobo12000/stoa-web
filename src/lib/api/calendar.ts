import { apiClient } from "./client";
import { ApiResponse } from "@/types/api";

export interface EconomicEvent {
  date: string;
  time: string;
  event: string;
  country: string;
  impact: string;
  actual: string;
  forecast: string;
  previous: string;
}

export interface EarningsEvent {
  date: string;
  symbol: string;
  name: string;
  time: "Before Open" | "After Close";
  estimate: number;
  revenue: number;
}

export const calendarApi = {
  getEconomicCalendar: async (): Promise<ApiResponse<EconomicEvent[]>> => {
    return apiClient.get<ApiResponse<EconomicEvent[]>>("/calendar/economic");
  },

  getEarningsCalendar: async (): Promise<ApiResponse<EarningsEvent[]>> => {
    return apiClient.get<ApiResponse<EarningsEvent[]>>("/calendar/earnings");
  },
};
