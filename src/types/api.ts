export interface ApiResponse<T> {
  data: T;
  meta: {
    request_id: string;
    timestamp: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    has_more: boolean;
    next_cursor: string | null;
    prev_cursor?: string | null;
    total?: number;
  };
  meta: {
    request_id: string;
    timestamp: string;
  };
}

export interface ApiError {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance: string;
  errors?: ValidationError[];
  retry_after?: number;
  required_tier?: string;
  upgrade_url?: string;
}

export interface ValidationError {
  field: string;
  message: string;
  value: unknown;
}
