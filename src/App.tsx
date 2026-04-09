import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DashboardLayout from "./layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import ApiDiscovery from "./pages/ApiDiscovery";
import RateLimiter from "./pages/RateLimiter";
import RequestLogs from "./pages/RequestLogs";
import SystemHealth from "./pages/SystemHealth";
import ApiConsole from "./pages/ApiConsole";
import TrafficMonitor from "./pages/TrafficMonitor";
import Simulator from "./pages/Simulator";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="discovery" element={<ApiDiscovery />} />
            <Route path="rate-limiter" element={<RateLimiter />} />
            <Route path="logs" element={<RequestLogs />} />
            <Route path="health" element={<SystemHealth />} />
            <Route path="console" element={<ApiConsole />} />
            <Route path="traffic" element={<TrafficMonitor />} />
            <Route path="simulator" element={<Simulator />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
