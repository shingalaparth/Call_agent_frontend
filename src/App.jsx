import AppRoutes from "@/app/routes";
import { store } from "@/app/store";
import { ThemeProvider } from "@/context/ThemeContext";
import WatermarkLogo from "@/shared/components/WatermarkLogo";
import Clarity from "@microsoft/clarity";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";

const App = () => {
  useEffect(() => {
    const clarityId = import.meta.env.VITE_CLARITY_PROJECT_ID;
    if (clarityId) {
      try {
        Clarity.init(clarityId);
      } catch (error) {
        console.error("Failed to initialize Clarity:", error);
      }
    }
  }, []);
  return (
    <Provider store={store}>
      <ThemeProvider>
        <WatermarkLogo />
        <AppRoutes />
        <Toaster position="top-right" />
      </ThemeProvider>
    </Provider>
  );
};

export default App;
