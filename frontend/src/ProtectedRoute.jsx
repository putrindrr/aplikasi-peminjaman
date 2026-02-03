import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    // kalau belum login
    return <Navigate to="/" replace />;
  }

  // kalau sudah login
  return children;
}

export default ProtectedRoute;
