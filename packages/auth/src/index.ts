import type { CurrentUser, PermissionCode } from "@platform/shared-types";

export type AuthState = {
  user: CurrentUser | null;
  permissions: Set<PermissionCode>;
};

export function createAuthState(
  user: CurrentUser | null,
  permissions: PermissionCode[]
): AuthState {
  return {
    user,
    permissions: new Set(permissions)
  };
}

export function hasPermission(
  authState: Pick<AuthState, "permissions">,
  permission: PermissionCode
) {
  return authState.permissions.has(permission);
}

export function hasAnyPermission(
  authState: Pick<AuthState, "permissions">,
  permissions: PermissionCode[]
) {
  return permissions.some((permission) => authState.permissions.has(permission));
}
