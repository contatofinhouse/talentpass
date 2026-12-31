import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Signup from "./pages/Signup";
import Auth from "./pages/Auth";
import Welcome from "./pages/Welcome";
import ManagerDashboard from "./pages/ManagerDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import EmployeeSelfSignup from "./pages/EmployeeSelfSignup";
import DemoPlayground from "./pages/DemoPlayground";
import AdminLeadsDashboard from "./pages/AdminLeadsDashboard";
import ResetPassword from "./pages/ResetPassword";
import PublicCourse from "./pages/PublicCourse";
import SignupEmployee from "./pages/SignupEmployee";
import ProtectedRoute from "./components/ProtectedRoute";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import SecurityTrust from "./pages/SecurityTrust";
import CorporateEducationGuide from "./pages/CorporateEducationGuide";
import { ScrollToTop } from "@/components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/demo" element={<DemoPlayground />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cadastro-colaborador" element={<EmployeeSelfSignup />} />
          <Route path="/login" element={<Auth />} />
          <Route
            path="/welcome"
            element={
              <ProtectedRoute>
                <Welcome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/dashboard"
            element={
              <ProtectedRoute role="manager">
                <ManagerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="employee">
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/leads"
            element={
              <ProtectedRoute role="admin">
                <AdminLeadsDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/resetpassword" element={<ResetPassword />} />
          <Route path="/termos-e-condicoes" element={<TermsConditions />} />
          <Route path="/politica-de-privacidade" element={<PrivacyPolicy />} />
          <Route path="/seguranca" element={<SecurityTrust />} />
          <Route path="/guia-educacao-corporativa" element={<CorporateEducationGuide />} />
          <Route path="/signupemployee" element={<SignupEmployee />} />
          <Route path="/curso/:id" element={<PublicCourse />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <SpeedInsights />
      <Analytics />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
