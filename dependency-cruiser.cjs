/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "no-app-to-app-imports",
      severity: "error",
      comment: "Apps must communicate through shared packages or federation contracts.",
      from: { path: "^apps/([^/]+)/src" },
      to: {
        path: "^apps/([^/]+)/src",
        pathNot: "^apps/$1/src"
      }
    },
    {
      name: "no-shared-to-app-imports",
      severity: "error",
      comment: "Shared packages and tooling must not depend on app internals.",
      from: { path: "^(packages|tooling)/" },
      to: { path: "^apps/" }
    }
  ],
  options: {
    tsConfig: {
      fileName: "tsconfig.base.json"
    },
    doNotFollow: {
      path: "node_modules"
    },
    includeOnly: "^((apps|packages|tooling)/)",
    exclude: {
      path: "\\.(test|spec|stories)\\.(ts|tsx)$"
    },
    enhancedResolveOptions: {
      extensions: [".ts", ".tsx", ".js", ".jsx", ".mjs", ".json"]
    }
  }
};
