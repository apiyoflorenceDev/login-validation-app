
import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <Routes>
      {/* Login */}
      <Route
        path="/login"
        element={<LoginPage />}
      />

      {/* Registration */}
      <Route
        path="/register"
        element={<RegisterPage />}
      />

      {/* Forgot Password */}
      <Route
        path="/forgot-password"
        element={<ForgotPasswordPage />}
      />

      {/* Protected Dashboard */}
      <Route
        path="/dashboard"
        element={<DashboardPage />}
      />

      {/* Unknown routes */}
      <Route
        path="*"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />
    </Routes>
  );
}

export default App;

