import axios, { AxiosError, type AxiosInstance, type AxiosRequestConfig } from "axios";

export type RequestClientOptions = {
  baseURL?: string;
  getToken?: () => string | null;
  onUnauthorized?: (error: AxiosError) => void;
};

export function createRequestClient(options: RequestClientOptions = {}): AxiosInstance {
  const client = axios.create({
    baseURL: options.baseURL,
    timeout: 20_000
  });

  client.interceptors.request.use((config) => {
    const token = options.getToken?.();

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response?.status === 401) {
        options.onUnauthorized?.(error);
      }

      return Promise.reject(error);
    }
  );

  return client;
}

export async function requestJson<TResponse>(
  client: AxiosInstance,
  config: AxiosRequestConfig
) {
  const response = await client.request<TResponse>(config);
  return response.data;
}
