import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import AdminPage from "./pages/AdminPage";
import AuthPage from "./pages/AuthPage";
import BuyCreditsPage from "./pages/BuyCreditsPage";
import DashboardPage from "./pages/DashboardPage";
import HistoryPage from "./pages/HistoryPage";
import JourneyPage from "./pages/JourneyPage";
import NewReadingPage from "./pages/NewReadingPage";
import ReadingResultPage from "./pages/ReadingResultPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/cadastro" element={<AuthPage mode="signup" />} />
          <Route path="/recuperar-senha" element={<AuthPage mode="reset" />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route index element={<DashboardPage />} />
              <Route path="/nova-tiragem" element={<NewReadingPage />} />
              <Route path="/resultado/:id" element={<ReadingResultPage />} />
              <Route path="/leitura/:id" element={<ReadingResultPage />} />
              <Route path="/historico" element={<HistoryPage />} />
              <Route path="/jornada" element={<JourneyPage />} />
              <Route path="/creditos" element={<BuyCreditsPage />} />
              <Route element={<ProtectedRoute adminOnly />}>
                <Route path="/admin" element={<AdminPage />} />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
