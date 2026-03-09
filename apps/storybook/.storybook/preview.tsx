import type { Preview } from "@storybook/react-vite";
import { ConfigProvider } from "antd";

import "antd/dist/reset.css";
import "@platform/tailwind-config/styles.css";

const preview: Preview = {
  decorators: [
    (Story) => (
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#0f766e",
            borderRadius: 14
          }
        }}
      >
        <div className="min-h-screen bg-platform-shell p-6 text-platform-ink">
          <Story />
        </div>
      </ConfigProvider>
    )
  ],
  parameters: {
    layout: "fullscreen",
    controls: {
      expanded: true
    }
  }
};

export default preview;
