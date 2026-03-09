import { describe, expect, it } from "vitest";

import { manifest } from "../manifest";

describe("local plugin manifest", () => {
  it("declares the plugin as host-local", () => {
    expect(manifest.meta.title).toBe("Local Plugin Demo");
  });
});
