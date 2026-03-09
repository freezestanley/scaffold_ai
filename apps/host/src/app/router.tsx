import { Card, Skeleton, Space, Statistic, Typography } from "antd";
import { Suspense } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";

import { AppShell } from "@platform/ui";

import { hostMenuItems, resolveActiveMenuKey } from "./registry";
import { remoteRouteRegistry } from "./remote-loader";
import { LocalPluginDemo } from "../plugins/local-plugin-demo";

function WorkbenchPage() {
  return (
    <Space direction="vertical" size={16} className="flex w-full">
      <Typography.Title level={2} className="!mb-0">
        Platform Workbench
      </Typography.Title>
      <Typography.Paragraph type="secondary" className="!mb-0">
        Unified shell for governed remote apps and host-local plugins.
      </Typography.Paragraph>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <Statistic title="Remote Apps" value={2} />
        </Card>
        <Card>
          <Statistic title="Local Plugins" value={1} />
        </Card>
        <Card>
          <Statistic title="Shared Packages" value={7} />
        </Card>
      </div>
    </Space>
  );
}

export function AppRouter() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AppShell
      title="Platform Host"
      subtitle="Governed admin platform shell"
      menuItems={hostMenuItems}
      activeMenuKey={resolveActiveMenuKey(location.pathname)}
      onNavigate={(key) => navigate(key === "workbench" ? "/" : `/${key}`)}
      headerActions={<Typography.Text type="secondary">Host Shell</Typography.Text>}
    >
      <Routes>
        <Route path="/" element={<WorkbenchPage />} />
        <Route path="/plugins/local-demo" element={<LocalPluginDemo />} />
        {remoteRouteRegistry.map((remoteRoute) => (
          (() => {
            const RemoteComponent = remoteRoute.component;

            return (
              <Route
                key={remoteRoute.key}
                path={`${remoteRoute.routePath}/*`}
                element={
                  <Suspense fallback={<Skeleton active paragraph={{ rows: 4 }} />}>
                    <RemoteComponent />
                  </Suspense>
                }
              />
            );
          })()
        ))}
      </Routes>
    </AppShell>
  );
}
