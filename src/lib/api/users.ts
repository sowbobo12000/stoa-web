import { apiClient } from "./client";
import { ApiResponse } from "@/types/api";
import { User, UserPreferences } from "@/types/auth";

export const usersApi = {
  getMe: async (): Promise<ApiResponse<User>> => {
    return apiClient.get<ApiResponse<User>>("/users/me");
  },

  updateMe: async (data: Partial<User>): Promise<ApiResponse<User>> => {
    return apiClient.put<ApiResponse<User>>("/users/me", data);
  },

  getPreferences: async (): Promise<ApiResponse<UserPreferences>> => {
    return apiClient.get<ApiResponse<UserPreferences>>(
      "/users/me/preferences"
    );
  },

  updatePreferences: async (
    data: Partial<UserPreferences>
  ): Promise<ApiResponse<UserPreferences>> => {
    return apiClient.put<ApiResponse<UserPreferences>>(
      "/users/me/preferences",
      data
    );
  },
};
