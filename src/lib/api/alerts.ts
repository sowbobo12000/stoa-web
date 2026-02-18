import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api";
import type { Alert, CreateAlertRequest } from "@/types/alert";

export async function getAlerts() {
  const response = await apiClient.get<ApiResponse<Alert[]>>("/alerts");
  return response.data;
}

export async function getAlert(id: string) {
  const response = await apiClient.get<ApiResponse<Alert>>(`/alerts/${id}`);
  return response.data;
}

export async function createAlert(data: CreateAlertRequest) {
  const response = await apiClient.post<ApiResponse<Alert>>("/alerts", data);
  return response.data;
}

export async function updateAlert(
  id: string,
  data: Partial<CreateAlertRequest>
) {
  const response = await apiClient.put<ApiResponse<Alert>>(
    `/alerts/${id}`,
    data
  );
  return response.data;
}

export async function deleteAlert(id: string) {
  return apiClient.delete(`/alerts/${id}`);
}
