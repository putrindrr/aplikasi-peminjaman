import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./admin/login";
import Dashboard from "./admin/Dashboard";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* HALAMAN LOGIN */}
        <Route path="/" element={<Login />} />

        {/* DASHBOARD (PROTECTED) */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* JIKA URL TIDAK DITEMUKAN */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
