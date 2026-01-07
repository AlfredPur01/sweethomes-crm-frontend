/**
 * Role Configuration - Single Source of Truth
 * Aligned with backend role constants
 * 
 * SECURITY NOTE: These are UI display values only.
 * All authorization decisions MUST be validated server-side.
 */

/**
 * Role enum matching Laravel backend constants
 */
export const ROLES = {
  ADMIN: "admin",
  WAREHOUSE_MANAGER: "warehouse_manager",
  BRANCH_MANAGER: "branch_manager",
  SALES: "sales",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

/**
 * Role metadata for UI display
 */
export interface RoleMetadata {
  value: Role;
  label: string;
  description: string;
}

/**
 * Role options for signup form
 * Order determines display order in UI
 */
export const ROLE_OPTIONS: RoleMetadata[] = [
  {
    value: ROLES.ADMIN,
    label: "Administrator",
    description: "Full system access and user management",
  },
  {
    value: ROLES.WAREHOUSE_MANAGER,
    label: "Warehouse Manager",
    description: "Inventory and warehouse operations management",
  },
  {
    value: ROLES.BRANCH_MANAGER,
    label: "Branch Manager",
    description: "Branch operations and staff oversight",
  },
  {
    value: ROLES.SALES,
    label: "Sales Representative",
    description: "Customer relations and sales operations",
  },
];

/**
 * Get role metadata by role value
 */
export function getRoleMetadata(role: Role): RoleMetadata | undefined {
  return ROLE_OPTIONS.find((option) => option.value === role);
}

/**
 * Validate if a string is a valid role
 */
export function isValidRole(role: string): role is Role {
  return Object.values(ROLES).includes(role as Role);
}
