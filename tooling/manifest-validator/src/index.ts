type MenuLike = {
  key?: string;
  title?: string;
};

type ManifestLike = {
  name?: string;
  version?: string;
  exposes?: {
    routes?: string;
  };
  capabilities?: {
    menus?: MenuLike[];
    permissions?: string[];
  };
  meta?: {
    title?: string;
  };
};

export function validateManifest(input: ManifestLike) {
  if (!input.name) {
    throw new Error("manifest name is required");
  }

  if (!input.version) {
    throw new Error("manifest version is required");
  }

  if (!input.exposes?.routes) {
    throw new Error("manifest exposes.routes is required");
  }

  if (!input.meta?.title) {
    throw new Error("manifest meta.title is required");
  }

  if (!Array.isArray(input.capabilities?.menus)) {
    throw new Error("manifest capabilities.menus must be an array");
  }

  if (!Array.isArray(input.capabilities?.permissions)) {
    throw new Error("manifest capabilities.permissions must be an array");
  }

  for (const menu of input.capabilities.menus) {
    if (!menu.key || !menu.title) {
      throw new Error("manifest menu items must include key and title");
    }
  }

  return input;
}
