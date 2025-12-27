import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataProvider } from "@/context/DataContext";
import Dashboard from "./pages/Dashboard";
import Equipment from "./pages/Equipment";
import Teams from "./pages/Teams";
import MaintenanceKanban from "./pages/MaintenanceKanban";
import MaintenanceCalendarPage from "./pages/MaintenanceCalendarPage";
import MaintenanceList from "./pages/MaintenanceList";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <DataProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/equipment" element={<Equipment />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/maintenance/kanban" element={<MaintenanceKanban />} />
            <Route path="/maintenance/calendar" element={<MaintenanceCalendarPage />} />
            <Route path="/maintenance/list" element={<MaintenanceList />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </DataProvider>
  </QueryClientProvider>
);

export default App;
