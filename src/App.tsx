import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import Index from "@/pages/Index";
import Events from "@/pages/Events";
import StudentLogin from "@/pages/StudentLogin";
import StudentSignup from "@/pages/StudentSignup";
import StudentDashboard from "@/pages/StudentDashboard";
import AdminLogin from "@/pages/AdminLogin";
import EventAdminDashboard from "@/pages/EventAdminDashboard";
import HostelAdminDashboard from "@/pages/HostelAdminDashboard";
import NotFound from "@/pages/NotFound";
import { auth } from "./firebase";
import { StudentProvider } from "./contexts/StudentContext";
console.log("Firebase Auth:", auth);

function App() {
  return (
    <StudentProvider>
    <BrowserRouter>
      <TooltipProvider>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/events" element={<Events />} />

          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/student/signup" element={<StudentSignup />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/event-dashboard" element={<EventAdminDashboard />} />
<Route path="/admin/hostel-dashboard" element={<HostelAdminDashboard />} />

          <Route path="*" element={<NotFound />} />
        </Routes>

        <Toaster />
        <Sonner />
      </TooltipProvider>
    </BrowserRouter>
    </StudentProvider>
  );
}

export default App;