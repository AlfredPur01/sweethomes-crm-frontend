/**
 * Application Routes Configuration
 * 
 * Centralized routing for the CRM application.
 * Routes are organized by feature for scalability.
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Feature pages
import { LoginPage, SignupPage } from "@/features/auth";
import { DashboardPage } from "@/features/dashboard";
import NotFound from "@/pages/NotFound";

/**
 * Route constants - use these for navigation
 */
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
  DASHBOARD: "/dashboard",
} as const;

/**
 * Application router component
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect home to login for now */}
        <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.LOGIN} replace />} />
        
        {/* Authentication routes */}
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.SIGNUP} element={<SignupPage />} />
        
        {/* Dashboard route */}
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
        
        {/* Catch-all for 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
