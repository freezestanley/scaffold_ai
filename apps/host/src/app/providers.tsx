import { ConfigProvider } from "antd";
import type { PropsWithChildren } from "react";

export function Providers({ children }: PropsWithChildren) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#0f766e",
          borderRadius: 14
        }
      }}
    >
      {children}
    </ConfigProvider>
  );
}
