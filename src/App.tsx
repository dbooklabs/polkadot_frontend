import { Routes, Route } from "react-router-dom";
import { AuthGate } from "./components/gates/AuthGate";
import AssistantHome from "./pages/AssistantHome"; // your main app screen
import LoginPage from "./pages/LoginPage"; // you can still link to this directly if needed
import AppLayout from "./layouts/AppLayout"; // layout that wraps your app

export default function App() {
  return (
    <Routes>
      {/* Protected routes go inside AuthGate */}
      <Route
        path="/"
        element={
          <AuthGate>
            <AppLayout>
              <AssistantHome />
            </AppLayout>
          </AuthGate>
        }
      />

      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
}
