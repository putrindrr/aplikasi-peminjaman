import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

// Import role-specific dashboards
import AdminDashboard from "./roles/AdminDashboard";
import PetugasDashboard from "./roles/PetugasDashboard";
import PengunjungDashboard from "./roles/PengunjungDashboard";

function Dashboard() {
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    setUserRole(role);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center gradient-bg">
        <div className="spinner-border text-white" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Route based on user role
  return (
    <Routes>
      <Route path="/*" element={
        userRole === 'admin' ? <AdminDashboard /> :
          userRole === 'petugas' ? <PetugasDashboard /> :
            userRole === 'pengunjung' ? <PengunjungDashboard /> :
              <Navigate to="/" replace />
      } />
    </Routes>
  );
}

export default Dashboard;
