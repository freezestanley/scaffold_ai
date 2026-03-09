import { Card, Descriptions, List, Tag, Typography } from "antd";

import { defineManifest } from "@platform/plugin-sdk";

import { HostContextDecorator } from "./HostContextDecorator";

const demoManifest = defineManifest({
  name: "local-plugin-demo",
  version: "0.0.1",
  exposes: {
    routes: "local"
  },
  capabilities: {
    menus: [
      {
        key: "plugins.local-demo",
        title: "Local Plugin Demo",
        path: "/plugins/local-demo"
      }
    ],
    permissions: ["plugins.local-demo.view"]
  },
  meta: {
    title: "Local Plugin Demo"
  }
});

export default {
  title: "Platform/PluginManifest"
};

export const Overview = {
  render: () => (
    <HostContextDecorator>
      <Card>
        <Typography.Title level={3}>Plugin Manifest Overview</Typography.Title>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Name">{demoManifest.name}</Descriptions.Item>
          <Descriptions.Item label="Version">{demoManifest.version}</Descriptions.Item>
          <Descriptions.Item label="Title">{demoManifest.meta.title}</Descriptions.Item>
        </Descriptions>
        <List
          className="mt-4"
          header="Declared Menus"
          dataSource={demoManifest.capabilities.menus}
          renderItem={(menu) => (
            <List.Item>
              <div className="flex items-center gap-2">
                <Tag color="gold">{menu.key}</Tag>
                <span>{menu.title}</span>
              </div>
            </List.Item>
          )}
        />
      </Card>
    </HostContextDecorator>
  )
};
