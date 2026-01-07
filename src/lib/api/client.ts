/**
 * API Client - Centralized API Abstraction Layer
 * 
 * SECURITY PRINCIPLES:
 * - No API URLs exposed in components
 * - All endpoints defined centrally
 * - Environment-based configuration
 * - Token handling abstracted away
 * 
 * NOTE: Actual API integration will be implemented in Phase 2
 * This establishes the secure foundation and patterns
 */

/**
 * API configuration - values will be injected via environment variables
 */
const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || "",
  timeout: 30000,
} as const;

/**
 * HTTP methods supported by the client
 */
type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/**
 * Request configuration options
 */
interface RequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
}

/**
 * Generic API response wrapper
 */
interface ApiResponse<T> {
  data: T;
  status: number;
  ok: boolean;
}

/**
 * API Client class - handles all HTTP communication
 * Implements security best practices for token handling
 */
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  /**
   * Get default headers for requests
   * Token retrieval will be implemented in Phase 2
   */
  private getDefaultHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    // Token injection will be added in Phase 2
    // const token = authService.getToken();
    // if (token) {
    //   headers["Authorization"] = `Bearer ${token}`;
    // }

    return headers;
  }

  /**
   * Build URL with query parameters
   */
  private buildUrl(
    endpoint: string,
    params?: Record<string, string | number | boolean>
  ): string {
    const url = new URL(endpoint, this.baseUrl);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, String(value));
      });
    }

    return url.toString();
  }

  /**
   * Generic request method
   */
  private async request<T>(
    method: HttpMethod,
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    const url = this.buildUrl(endpoint, config?.params);

    const headers = {
      ...this.getDefaultHeaders(),
      ...config?.headers,
    };

    const options: RequestInit = {
      method,
      headers,
      credentials: "include", // Important for cookie-based auth
    };

    if (data && method !== "GET") {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, options);
      const responseData = await response.json();

      return {
        data: responseData,
        status: response.status,
        ok: response.ok,
      };
    } catch (error) {
      // Error handling will be enhanced in Phase 2
      throw error;
    }
  }

  /**
   * HTTP method shortcuts
   */
  async get<T>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>("GET", endpoint, undefined, config);
  }

  async post<T>(
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>("POST", endpoint, data, config);
  }

  async put<T>(
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>("PUT", endpoint, data, config);
  }

  async patch<T>(
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>("PATCH", endpoint, data, config);
  }

  async delete<T>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>("DELETE", endpoint, undefined, config);
  }
}

/**
 * Export singleton instance
 * All API calls should go through this client
 */
export const apiClient = new ApiClient(API_CONFIG.baseUrl);

/**
 * API endpoints - centralized endpoint definitions
 * Never expose these directly to components
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/api/auth/login",
    LOGOUT: "/api/auth/logout",
    SIGNUP: "/api/auth/register",
    ME: "/api/auth/me",
    REFRESH: "/api/auth/refresh",
  },
  // Additional endpoints will be added in later phases
} as const;
