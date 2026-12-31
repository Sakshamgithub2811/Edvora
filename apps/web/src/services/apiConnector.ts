import axios, { type AxiosRequestConfig, type AxiosResponse, type Method } from "axios"

export const axiosInstance = axios.create({})

export function apiConnector<T = unknown>(
  method: Method,
  url: string,
  bodyData?: unknown,
  headers?: Record<string, string>,
  params?: Record<string, unknown>
): Promise<AxiosResponse<T>> {
  const config: AxiosRequestConfig = {
    method,
    url,
    data: bodyData ?? null,
    headers: headers ?? undefined,
    params: params ?? undefined,
  }
  return axiosInstance<T>(config)
}
