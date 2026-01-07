/**
 * Authentication Validation Schemas
 * Using Zod for type-safe validation
 * 
 * These schemas define validation rules that should match
 * backend validation for consistency
 */

import { z } from "zod";
import { ROLES, type Role } from "@/config/roles.config";

/**
 * Email validation with proper format checking
 */
const emailSchema = z
  .string()
  .min(1, "Email is required")
  .email("Please enter a valid email address")
  .max(255, "Email must be less than 255 characters");

/**
 * Password validation with security requirements
 */
const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password must be less than 128 characters")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    "Password must contain at least one uppercase letter, one lowercase letter, and one number"
  );

/**
 * Name validation
 */
const nameSchema = z
  .string()
  .min(2, "Name must be at least 2 characters")
  .max(100, "Name must be less than 100 characters")
  .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes");

/**
 * Role validation - ensures only valid roles are accepted
 */
const roleSchema = z.enum(
  [ROLES.ADMIN, ROLES.WAREHOUSE_MANAGER, ROLES.BRANCH_MANAGER, ROLES.SALES] as [
    Role,
    ...Role[]
  ],
  {
    errorMap: () => ({ message: "Please select a valid role" }),
  }
);

/**
 * Login form schema
 */
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
  remember: z.boolean().optional().default(false),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Signup form schema with password confirmation
 */
export const signupSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    password: passwordSchema,
    password_confirmation: z.string().min(1, "Please confirm your password"),
    role: roleSchema,
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match",
    path: ["password_confirmation"],
  });

export type SignupFormData = z.infer<typeof signupSchema>;
