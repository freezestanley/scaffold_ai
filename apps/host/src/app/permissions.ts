export function canAccessPermission(permissions: string[], required: string) {
  return permissions.includes(required);
}

export function filterAllowedPermissions(permissions: string[], available: string[]) {
  return permissions.filter((permission) => available.includes(permission));
}
