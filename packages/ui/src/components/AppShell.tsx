import { Layout, Menu, Space, Typography } from "antd";
import type { MenuProps } from "antd";
import type { PropsWithChildren, ReactNode } from "react";

const { Content, Header, Sider } = Layout;
const { Title, Text } = Typography;

export type AppShellProps = PropsWithChildren<{
  title: string;
  subtitle?: string;
  menuItems: MenuProps["items"];
  activeMenuKey?: string;
  onNavigate?: (key: string) => void;
  headerActions?: ReactNode;
}>;

export function AppShell({
  title,
  subtitle,
  menuItems,
  activeMenuKey,
  onNavigate,
  headerActions,
  children
}: AppShellProps) {
  return (
    <Layout className="min-h-screen bg-slate-50">
      <Sider theme="light" width={248} className="border-r border-slate-200">
        <div className="px-6 py-5">
          <Title level={4} className="!mb-1">
            {title}
          </Title>
          {subtitle ? <Text type="secondary">{subtitle}</Text> : null}
        </div>
        <Menu
          mode="inline"
          items={menuItems}
          selectedKeys={activeMenuKey ? [activeMenuKey] : []}
          onClick={(event) => onNavigate?.(event.key)}
        />
      </Sider>
      <Layout>
        <Header className="flex items-center justify-end border-b border-slate-200 bg-white px-6">
          <Space>{headerActions}</Space>
        </Header>
        <Content className="p-6">{children}</Content>
      </Layout>
    </Layout>
  );
}
