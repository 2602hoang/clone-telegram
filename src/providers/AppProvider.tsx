"use client";
import { AxiosProvider } from "./AxiosProvider";
import CustomQueryClientProvider from "./QueryClientProvider";

type AppProviderProps = {
  children: React.ReactNode;
};
const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  return (
    <AxiosProvider>
      <CustomQueryClientProvider>{children}</CustomQueryClientProvider>
    </AxiosProvider>
  );
};
export default AppProvider;
