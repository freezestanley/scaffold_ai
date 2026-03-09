import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PermissionButton } from "../PermissionButton";

describe("PermissionButton", () => {
  it("hides children when the permission is missing", () => {
    render(<PermissionButton allowed={false}>Delete</PermissionButton>);

    expect(screen.queryByText("Delete")).toBeNull();
  });
});
