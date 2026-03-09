import { describe, expect, it } from "vitest";

import { manifest } from "../manifest";

describe("micro-system manifest", () => {
  it("declares a namespaced menu key", () => {
    expect(manifest.capabilities.menus[0]?.key).toBe("system.home");
  });
});
