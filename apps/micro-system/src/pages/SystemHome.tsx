import { Card, Space, Tag, Typography } from "antd";

import { PermissionButton } from "@platform/ui";

export function SystemHome() {
  return (
    <Space direction="vertical" size={16} className="flex w-full">
      <div>
        <Typography.Title level={2} className="!mb-0">
          System Home
        </Typography.Title>
        <Typography.Paragraph type="secondary" className="!mb-0">
          Standalone-ready system module for users, roles, and access governance.
        </Typography.Paragraph>
      </div>
      <Card>
        <Space direction="vertical" size={12}>
          <Tag color="cyan">remote app</Tag>
          <Typography.Text>
            This domain exposes menus and routes through the platform plugin manifest.
          </Typography.Text>
          <PermissionButton allowed type="primary">
            Manage Users
          </PermissionButton>
        </Space>
      </Card>
    </Space>
  );
}
