import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { DashboardProvider } from "./contexts/DashboardContext";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./hooks/protectedroutes";
import Index from "./pages/Index";
import About from "./pages/About";
import SignupPage from "./pages/SIgnupPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/Dashboard";
import DepositPage from "./pages/Deposit";
import WithdrawalPage from "./pages/Withdraw";
import TransactionsPage from "./pages/Transactions";
import ForgotPasswordPage from "./pages/ForgotPassword";
import ResetPasswordPage from "./pages/ResetPassword";
import VerifyEmailPage from "./pages/VerifyEmail";
import SettingsPage from "./pages/SettingsPage";
import LinkedBanksPage from "./pages/LinkedBanks";
import ProfileUpdatePage from "./pages/ProfileUpdate";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider defaultTheme="light">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <DashboardProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/deposit"
                  element={
                    <ProtectedRoute>
                      <DepositPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/withdrawal"
                  element={
                    <ProtectedRoute>
                      <WithdrawalPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/transactions"
                  element={
                    <ProtectedRoute>
                      <TransactionsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/forgot-password"
                  element={
                    <ProtectedRoute>
                      <ForgotPasswordPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/reset-password"
                  element={
                    <ProtectedRoute>
                      <ResetPasswordPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/verify-email"
                  element={
                    <ProtectedRoute>
                      <VerifyEmailPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings"
                  element={
                    <ProtectedRoute>
                      <SettingsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings/profile-update"
                  element={
                    <ProtectedRoute>
                      <ProfileUpdatePage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings/linked-banks"
                  element={
                    <ProtectedRoute>
                      <LinkedBanksPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </DashboardProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
