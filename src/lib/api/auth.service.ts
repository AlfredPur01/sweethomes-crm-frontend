/**
 * Authentication Service - Abstraction Layer
 * 
 * SECURITY PRINCIPLES:
 * - No direct API exposure to components
 * - Token management abstracted
 * - Credentials never stored client-side
 * 
 * NOTE: Actual API calls will be implemented in Phase 2
 * This file establishes the service pattern and type safety
 */

import type {
  LoginCredentials,
  SignupPayload,
  AuthResponse,
  AuthenticatedUser,
} from "@/types/user.types";

/**
 * Authentication service interface
 * Components depend on this interface, not implementation details
 */
export interface IAuthService {
  login(credentials: LoginCredentials): Promise<AuthResponse>;
  signup(payload: SignupPayload): Promise<AuthResponse>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<AuthenticatedUser | null>;
}

/**
 * Mock auth service for Phase 1 development
 * Will be replaced with real implementation in Phase 2
 */
class AuthService implements IAuthService {
  /**
   * Simulate login - Phase 2 will implement real API call
   */
  async login(_credentials: LoginCredentials): Promise<AuthResponse> {
    // Phase 2: Replace with actual API call
    // return apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials);
    
    throw new Error(
      "Authentication not implemented. Backend integration required."
    );
  }

  /**
   * Simulate signup - Phase 2 will implement real API call
   */
  async signup(_payload: SignupPayload): Promise<AuthResponse> {
    // Phase 2: Replace with actual API call
    // return apiClient.post<AuthResponse>(API_ENDPOINTS.AUTH.SIGNUP, payload);
    
    throw new Error(
      "Registration not implemented. Backend integration required."
    );
  }

  /**
   * Simulate logout - Phase 2 will implement real API call
   */
  async logout(): Promise<void> {
    // Phase 2: Replace with actual API call
    // await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    
    throw new Error("Logout not implemented. Backend integration required.");
  }

  /**
   * Get current user - Phase 2 will implement real API call
   */
  async getCurrentUser(): Promise<AuthenticatedUser | null> {
    // Phase 2: Replace with actual API call
    // const response = await apiClient.get<AuthenticatedUser>(API_ENDPOINTS.AUTH.ME);
    // return response.data;
    
    return null;
  }
}

/**
 * Export singleton instance
 * All auth operations should go through this service
 */
export const authService = new AuthService();
