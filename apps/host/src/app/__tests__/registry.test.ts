import { describe, expect, it } from "vitest";

import { buildVisibleMenus } from "../registry";

describe("buildVisibleMenus", () => {
  it("keeps only menus allowed by backend policy", () => {
    const result = buildVisibleMenus(
      [
        { key: "system.users", title: "Users" },
        { key: "system.roles", title: "Roles" }
      ],
      ["system.users"]
    );

    expect(result).toEqual([{ key: "system.users", title: "Users" }]);
  });
});
