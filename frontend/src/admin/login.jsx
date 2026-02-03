import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await authAPI.login(email, password);

      if (data.success) {
        // Simpan data user ke localStorage
        localStorage.setItem("token", "dummy-session-token"); // Added for ProtectedRoute
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("email", data.user.email);
        localStorage.setItem("userName", data.user.nama);
        localStorage.setItem("userRole", data.user.role);

        // Pindah ke dashboard
        navigate("/dashboard");
      } else {
        setError(data.message || "Email atau password salah");
      }
    } catch (err) {
      setError(err.message || "Gagal terhubung ke server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center animated-gradient position-relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10">
        <div className="position-absolute rounded-circle bg-white" style={{ width: '300px', height: '300px', top: '-100px', left: '-100px' }}></div>
        <div className="position-absolute rounded-circle bg-white" style={{ width: '200px', height: '200px', bottom: '-50px', right: '-50px' }}></div>
      </div>

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">
            {/* Logo/Brand */}
            <div className="text-center mb-4 animate__animated animate__fadeInDown">
              <div className="d-inline-flex align-items-center justify-content-center bg-white rounded-circle shadow-lg mb-3" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-phone text-primary" style={{ fontSize: '2.5rem' }}></i>
              </div>
              <h1 className="text-white fw-bold font-display mb-2">iPhone Rental</h1>
              <p className="text-white-50">Sistem Manajemen Peminjaman</p>
            </div>

            {/* Login Card */}
            <div className="card border-0 shadow-lg rounded-4 glass-dark animate__animated animate__fadeInUp">
              <div className="card-body p-4">
                <h3 className="text-center text-white fw-bold mb-1">
                  Selamat Datang
                </h3>
                <p className="text-center text-white-50 mb-4">Masuk ke akun Anda</p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label text-white">
                      <i className="bi bi-envelope me-2"></i>
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg bg-white bg-opacity-10 border-0 text-white placeholder-white-50"
                      id="email"
                      placeholder="nama@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      style={{ backdropFilter: 'blur(10px)' }}
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label text-white">
                      <i className="bi bi-lock me-2"></i>
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg bg-white bg-opacity-10 border-0 text-white placeholder-white-50"
                      id="password"
                      placeholder="Masukkan password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      style={{ backdropFilter: 'blur(10px)' }}
                    />
                  </div>

                  {error && (
                    <div className="alert alert-danger bg-danger bg-opacity-10 border-danger text-white py-2 mb-3" role="alert">
                      <i className="bi bi-exclamation-triangle me-2"></i>
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-light btn-lg w-100 fw-semibold shadow-sm"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Memproses...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        Masuk
                      </>
                    )}
                  </button>
                </form>

                {/* Demo Credentials */}
                <div className="mt-4 pt-3 border-top border-white border-opacity-10">
                  <p className="text-white-50 text-center mb-2 small">
                    <i className="bi bi-info-circle me-1"></i>
                    Akun Demo:
                  </p>
                  <div className="row g-2 text-center">
                    <div className="col-4">
                      <div className="bg-white bg-opacity-10 rounded p-2 small">
                        <div className="text-white fw-semibold">Admin</div>
                        <div className="text-white-50" style={{ fontSize: '0.7rem' }}>admin@demo.com</div>
                        <div className="text-white-50" style={{ fontSize: '0.7rem' }}>admin123</div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="bg-white bg-opacity-10 rounded p-2 small">
                        <div className="text-white fw-semibold">Petugas</div>
                        <div className="text-white-50" style={{ fontSize: '0.7rem' }}>petugas@demo.com</div>
                        <div className="text-white-50" style={{ fontSize: '0.7rem' }}>petugas123</div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="bg-white bg-opacity-10 rounded p-2 small">
                        <div className="text-white fw-semibold">Pengunjung</div>
                        <div className="text-white-50" style={{ fontSize: '0.7rem' }}>pengunjung@demo.com</div>
                        <div className="text-white-50" style={{ fontSize: '0.7rem' }}>pengunjung123</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-center text-white-50 mt-3 small">
              © 2026 iPhone Rental System. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
