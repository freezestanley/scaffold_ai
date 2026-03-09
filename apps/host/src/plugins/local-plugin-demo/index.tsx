import { Card, Space, Tag, Typography } from "antd";

export function LocalPluginDemo() {
  return (
    <Card>
      <Space direction="vertical" size={12}>
        <Tag color="gold">local plugin</Tag>
        <Typography.Title level={3} className="!mb-0">
          Local Plugin Demo
        </Typography.Title>
        <Typography.Paragraph className="!mb-0" type="secondary">
          Lightweight platform capabilities can stay inside the host without becoming a
          remote deployment unit.
        </Typography.Paragraph>
      </Space>
    </Card>
  );
}
