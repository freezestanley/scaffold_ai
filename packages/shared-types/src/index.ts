export type EmptyObject = Record<string, never>;

export type PermissionCode = string;

export type FeatureCode = string;

export type MenuCapability = {
  key: string;
  title: string;
  path?: string;
  icon?: string;
  order?: number;
  children?: MenuCapability[];
};

export type AppRouteDefinition = {
  path: string;
  title: string;
  element?: unknown;
  permissions?: PermissionCode[];
};

export type CurrentUser = {
  id: string;
  name: string;
  tenantId?: string;
  roles: string[];
};

export type ThemeTokens = {
  brandColor?: string;
  radius?: number;
};

export type MicroAppManifest = {
  name: string;
  version: string;
  remoteEntry?: string;
  exposes: {
    routes: string;
    bootstrap?: string;
  };
  capabilities: {
    menus: MenuCapability[];
    permissions: PermissionCode[];
    features?: FeatureCode[];
  };
  meta: {
    title: string;
    order?: number;
    icon?: string;
  };
};
