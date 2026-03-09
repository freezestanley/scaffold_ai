export type RemoteAppDefinition = {
  name: string;
  key: string;
  entry: string;
  exposes: {
    manifest: string;
    routes: string;
  };
};

export function normalizeRemoteName(name: string) {
  return name.replaceAll("-", "_");
}

export const remoteApps: RemoteAppDefinition[] = [
  {
    name: "micro-system",
    key: normalizeRemoteName("micro-system"),
    entry: "http://localhost:5174/assets/remoteEntry.js",
    exposes: {
      manifest: "./manifest",
      routes: "./routes"
    }
  }
];
