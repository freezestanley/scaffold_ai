import { describe, expect, it } from "vitest";

import { validateManifest } from "../index";

describe("validateManifest", () => {
  it("rejects manifests without a name", () => {
    expect(() => validateManifest({})).toThrow();
  });
});
