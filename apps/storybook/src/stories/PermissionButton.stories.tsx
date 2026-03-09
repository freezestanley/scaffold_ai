import type { ReactElement } from "react";

import { PermissionButton } from "@platform/ui";

import { HostContextDecorator } from "./HostContextDecorator";

export default {
  title: "Platform/PermissionButton",
  component: PermissionButton,
  decorators: [
    (Story: () => ReactElement) => (
      <HostContextDecorator>
        <Story />
      </HostContextDecorator>
    )
  ],
  argTypes: {
    allowed: {
      control: "boolean"
    }
  }
};

export const Allowed = {
  args: {
    allowed: true,
    children: "Manage Users",
    type: "primary"
  }
};

export const Hidden = {
  args: {
    allowed: false,
    children: "Delete User"
  }
};
