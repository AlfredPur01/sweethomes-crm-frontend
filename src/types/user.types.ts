/**
 * User Types - Mirrors Laravel User Model
 * These interfaces are designed to map cleanly to backend responses
 */

import { Role } from "@/config/roles.config";

/**
 * Base user interface matching Laravel User model
 */
export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * User data returned from authentication endpoints
 * May include additional metadata
 */
export interface AuthenticatedUser extends User {
  permissions?: string[];
}

/**
 * Login request payload
 */
export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

/**
 * Signup request payload
 */
export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  role: Role;
}

/**
 * Authentication response from backend
 */
export interface AuthResponse {
  user: AuthenticatedUser;
  message?: string;
}

/**
 * Generic API error response
 */
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}
