import { Card, Descriptions, Tag } from "antd";
import type { PropsWithChildren } from "react";

import { createMockHostContext } from "@platform/plugin-sdk";

const hostContext = createMockHostContext({
  permissions: ["system.users.view", "system.users.edit"],
  theme: {
    brandColor: "#0f766e",
    radius: 14
  }
});

export function HostContextDecorator({ children }: PropsWithChildren) {
  return (
    <div className="space-y-4">
      <Card size="small">
        <Descriptions column={1} title="Mock Host Context" size="small">
          <Descriptions.Item label="Permissions">
            <div className="flex flex-wrap gap-2">
              {hostContext.permissions.map((permission) => (
                <Tag key={permission} color="cyan">
                  {permission}
                </Tag>
              ))}
            </div>
          </Descriptions.Item>
          <Descriptions.Item label="Brand Color">
            {hostContext.theme.brandColor}
          </Descriptions.Item>
        </Descriptions>
      </Card>
      {children}
    </div>
  );
}
