import { describe, expect, it } from "vitest";

import { normalizeRemoteName } from "../remote-loader";

describe("normalizeRemoteName", () => {
  it("returns a safe federation key", () => {
    expect(normalizeRemoteName("micro-system")).toBe("micro_system");
  });
});
