import type { ReactNode } from "react";
import HttpError from "@/src/error/HttpError";
import React, { createContext, useCallback, useContext, useMemo } from "react";
import axios, { AxiosInstance } from "axios";

type AxiosContextType = {
  axiosInstance: () => AxiosInstance;
};

const AxiosContext = createContext<AxiosContextType | undefined>(undefined);

type AxiosProviderProps = {
  children: ReactNode;
};

export const AxiosProvider: React.FC<AxiosProviderProps> = ({ children }) => {
  const serverURL = "https://server-url.com"; // server

  const createAxiosInstance = useCallback(() => {
    const instance = axios.create({
      baseURL: serverURL,
      timeout: 10000,
    });

    instance.interceptors.response.use(
      (response) => {
        if (!response.data) {
          throw new HttpError(204, "No Content: No data found");
        }
        return response;
      },
      (error) => {
        if (error.response) {
          const status = error.response.status;
          const messages: { [key: number]: string } = {
            304: "304 || Not Modified: The request was not modified",
            400: "400 || Bad Request: The request was invalid or cannot be served",
            401: "401 || Unauthorized: Authentication failed",
            403: "403 || Forbidden: The request is not allowed",
            404: "404 || Not Found: The requested resource could not be found",
            500: "500 || Internal Server Error: Something went wrong on the server",
            409: "409 || Conflict: The request could not be completed due to a conflict",
          };
          throw new HttpError(
            status,
            messages[status] || `An error occurred: ${error.message}`
          );
        } else if (error.request) {
          throw new HttpError(
            0,
            "Network Error: No response received from the server"
          );
        } else {
          throw new HttpError(0, `Error: ${error.message}`);
        }
      }
    );

    return instance;
  }, [serverURL]);

  const contextValue = useMemo(
    () => ({ axiosInstance: createAxiosInstance }),
    [createAxiosInstance]
  );

  return <AxiosContext value={contextValue}>{children}</AxiosContext>;
};

export const useAxios = (): AxiosContextType => {
  const context = useContext(AxiosContext);
  if (!context) {
    throw new Error("useAxios must be used within an AxiosProvider");
  }
  return context;
};
