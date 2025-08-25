import axios, { AxiosError } from "axios";
import { logger } from "../../util/logger";

export const baseApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Helper to extract safe error info
const extractErrorInfo = (error: AxiosError) => ({
  url: error.config?.url,
  method: error.config?.method,
  status: error.response?.status,
  data: error.response?.data,
});

// Log every request
baseApi.interceptors.request.use(
  (config) => {
    logger.debug("HTTP Request", {
      context: "Axios",
      data: {
        url: config.url,
        method: config.method,
        params: config.params,
        data: config.data,
      },
    });
    return config;
  },
  (error: AxiosError) => {
    logger.error("HTTP Request Error", {
      context: "Axios",
      data: extractErrorInfo(error),
    });
    return Promise.reject(error);
  },
);

// Log every response
baseApi.interceptors.response.use(
  (response) => {
    logger.info("HTTP Response", {
      context: "Axios",
      data: {
        url: response.config.url,
        status: response.status,
        data: response.data,
      },
    });
    return response;
  },
  (error: AxiosError) => {
    logger.error("HTTP Response Error", {
      context: "Axios",
      data: extractErrorInfo(error),
    });
    return Promise.reject(error);
  },
);
