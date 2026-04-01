import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import AppShell from "@/components/AppShell";
import Dashboard from "./pages/Dashboard";
import Inventario from "./pages/Inventario";
import Encargos from "./pages/Encargos";
import Artesanas from "./pages/Artesanas";
import Tiendas from "./pages/Tiendas";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const OnlineWatcher = () => {
  const setOnline = useAppStore((s) => s.setOnline);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, [setOnline]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner position="top-center" richColors closeButton />
      <OnlineWatcher />
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/inventario" element={<Inventario />} />
            <Route path="/encargos" element={<Encargos />} />
            <Route path="/artesanas" element={<Artesanas />} />
            <Route path="/tiendas" element={<Tiendas />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
