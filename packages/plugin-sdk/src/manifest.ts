import type { MicroAppManifest } from "@platform/shared-types";

export function defineManifest<TManifest extends MicroAppManifest>(
  manifest: TManifest
): TManifest {
  return manifest;
}

export type { MicroAppManifest } from "@platform/shared-types";
