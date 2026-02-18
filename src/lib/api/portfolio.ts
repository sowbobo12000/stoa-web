import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api";
import type { Portfolio, Holding, Performance } from "@/types/portfolio";

export async function getPortfolios() {
  const response = await apiClient.get<ApiResponse<Portfolio[]>>("/portfolios");
  return response.data;
}

export async function getPortfolio(id: string) {
  const response = await apiClient.get<ApiResponse<Portfolio>>(
    `/portfolios/${id}`
  );
  return response.data;
}

export async function createPortfolio(data: { name: string; currency?: string }) {
  const response = await apiClient.post<ApiResponse<Portfolio>>(
    "/portfolios",
    data
  );
  return response.data;
}

export async function updatePortfolio(id: string, data: { name: string }) {
  const response = await apiClient.put<ApiResponse<Portfolio>>(
    `/portfolios/${id}`,
    data
  );
  return response.data;
}

export async function deletePortfolio(id: string) {
  return apiClient.delete(`/portfolios/${id}`);
}

export async function getHoldings(portfolioId: string) {
  const response = await apiClient.get<ApiResponse<Holding[]>>(
    `/portfolios/${portfolioId}/holdings`
  );
  return response.data;
}

export async function addHolding(
  portfolioId: string,
  data: {
    symbol: string;
    shares: number;
    cost_basis: number;
    acquired_date?: string;
  }
) {
  const response = await apiClient.post<ApiResponse<Holding>>(
    `/portfolios/${portfolioId}/holdings`,
    data
  );
  return response.data;
}

export async function deleteHolding(portfolioId: string, holdingId: string) {
  return apiClient.delete(`/portfolios/${portfolioId}/holdings/${holdingId}`);
}

export async function getPerformance(
  portfolioId: string,
  params?: { period?: string; benchmark?: string }
) {
  const response = await apiClient.get<ApiResponse<Performance>>(
    `/portfolios/${portfolioId}/performance`,
    { params }
  );
  return response.data;
}
