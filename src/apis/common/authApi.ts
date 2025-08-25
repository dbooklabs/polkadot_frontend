// src/api/authApi.ts
import type { AxiosRequestConfig, AxiosResponse } from "axios";
import { baseApi } from "./axios";

export function useAuthApi() {

  /**
   * GET with a required generic for the response type.
   */
  async function get<T>(
    url: string,
    config: AxiosRequestConfig = {},
  ): Promise<AxiosResponse<T>> {
    // const token = await getAccessToken();
    return baseApi.get<T>(url, {
      ...config,
      // headers: { Authorization: `Bearer ${token}`, ...config.headers },
    });
  }

  /**
   * POST with a request‐body & response‐body generic.
   */
  async function post<Req = unknown, Res = unknown>(
    url: string,
    data?: Req,
    config: AxiosRequestConfig = {},
  ): Promise<AxiosResponse<Res>> {
    // const token = await getAccessToken();
    return baseApi.post<Res>(url, data, {
      ...config,
      // headers: { Authorization: `Bearer ${token}`, ...config.headers },
    });
  }

  return { get, post };
}
