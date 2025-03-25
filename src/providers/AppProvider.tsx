"use client";
import { AxiosProvider } from "./AxiosProvider";
import CustomQueryClientProvider from "./QueryClientProvider";
import { ThemeProvider } from "./ThemeProvider";

type AppProviderProps = {
  children: React.ReactNode;
};
const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  return (
    <AxiosProvider>
      <CustomQueryClientProvider>
        <ThemeProvider
          attribute="class"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </CustomQueryClientProvider>
    </AxiosProvider>
  );
};
export default AppProvider;
