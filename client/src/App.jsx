import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "@components/ScrollToTop.jsx";
import { AuthProvider, useAuth } from "@context/AuthContext.jsx";
import { LanguageProvider, useLanguage } from "@context/LanguageContext.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import MainLayout  from "@layouts/MainLayout.jsx";

import HomePage          from "@pages/HomePage.jsx";
import ProjectsPage      from "@pages/ProjectsPage.jsx";
import ProjectDetailPage from "@pages/ProjectDetailPage.jsx";
import PropertiesPage    from "@pages/PropertiesPage.jsx";
import UnitDetailPage    from "@pages/UnitDetailPage.jsx";
import AuthPage          from "@pages/AuthPage.jsx";
import AboutPage         from "@pages/AboutPage.jsx";
import ContactPage       from "@pages/ContactPage.jsx";

import MyReservationsPage    from "@pages/MyReservationsPage.jsx";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 5 * 60 * 1000 } },
});

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();
  if (isLoading)
    return (
      <div className="flex items-center justify-center h-screen text-neutral-500 text-[16px]">
        جاري التحميل...
      </div>
    );
  if (!user) return <Navigate to="/auth" replace />;
  return children;
};

const AppRoutes = () => (
  <Routes>
    {/* Public / Client Routes */}
    <Route element={<MainLayout />}>
      <Route index                 element={<HomePage />} />
      <Route path="projects"       element={<ProjectsPage />} />
      <Route path="projects/:id"   element={<ProjectDetailPage />} />
      <Route path="properties"     element={<PropertiesPage />} />
      <Route path="properties/:id" element={<UnitDetailPage />} />
      <Route path="about"          element={<AboutPage />} />
      <Route path="contact"        element={<ContactPage />} />

      {/* Auth & Registration Routes inside MainLayout */}
      <Route path="auth" element={<AuthPage />} />
      <Route path="login" element={<AuthPage defaultMode="login" />} />
      <Route path="register" element={<AuthPage defaultMode="register" />} />
      <Route path="forgot-password" element={<AuthPage defaultMode="forgot" />} />

      {/* Authenticated Client */}
      <Route
        path="my-reservations"
        element={
          <ProtectedRoute>
            <MyReservationsPage />
          </ProtectedRoute>
        }
      />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
