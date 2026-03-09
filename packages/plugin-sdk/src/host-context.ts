import type { CurrentUser, PermissionCode, ThemeTokens } from "@platform/shared-types";

export type RequestLike = {
  get: <TResponse>(url: string, config?: Record<string, unknown>) => Promise<TResponse>;
  post: <TResponse>(
    url: string,
    data?: unknown,
    config?: Record<string, unknown>
  ) => Promise<TResponse>;
};

export type EventBus = {
  emit: (event: string, payload?: unknown) => void;
  on: (event: string, listener: (payload?: unknown) => void) => () => void;
};

export type HostAppContext = {
  user: CurrentUser | null;
  permissions: PermissionCode[];
  getToken: () => string | null;
  request: RequestLike;
  navigate: (to: string) => void;
  eventBus: EventBus;
  theme: ThemeTokens;
};

export function createMockHostContext(
  overrides: Partial<HostAppContext> = {}
): HostAppContext {
  return {
    user: null,
    permissions: [],
    getToken: () => null,
    request: {
      async get<TResponse>() {
        return {} as TResponse;
      },
      async post<TResponse>() {
        return {} as TResponse;
      }
    },
    navigate() {},
    eventBus: {
      emit() {},
      on() {
        return () => {};
      }
    },
    theme: {},
    ...overrides
  };
}
