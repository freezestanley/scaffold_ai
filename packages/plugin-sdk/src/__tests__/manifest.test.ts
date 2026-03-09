import { describe, expect, it } from "vitest";

import { defineManifest } from "../manifest";

describe("defineManifest", () => {
  it("returns the manifest unchanged for a valid config", () => {
    const manifest = defineManifest({
      name: "micro-system",
      version: "0.0.1",
      exposes: { routes: "./routes" },
      capabilities: { menus: [], permissions: [] },
      meta: { title: "System" }
    });

    expect(manifest.name).toBe("micro-system");
  });
});
