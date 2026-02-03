import { Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import Home from "../Home";
import Sewa from "../sewa";
import User from "../user";
import TambahUser from "../tambah_user";
import EditUser from "../edit_user";

function AdminDashboard() {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const userName = localStorage.getItem("userName") || "Admin";

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div className="d-flex vh-100 overflow-hidden bg-light">
            {/* SIDEBAR */}
            <aside
                className={`gradient-bg-purple text-white d-flex flex-column shadow-lg ${sidebarOpen ? "" : "d-none d-lg-flex"
                    }`}
                style={{ width: "280px", minHeight: "100vh" }}
            >
                <div className="p-4 border-bottom border-white border-opacity-10">
                    <div className="d-flex align-items-center mb-2">
                        <div className="bg-white bg-opacity-20 rounded-circle p-2 me-3">
                            <i className="bi bi-shield-check fs-4"></i>
                        </div>
                        <div>
                            <h5 className="mb-0 fw-bold">Admin Panel</h5>
                            <small className="text-white-50">Full Access</small>
                        </div>
                    </div>
                    <div className="mt-3 p-2 bg-white bg-opacity-10 rounded">
                        <small className="text-white-50 d-block">Logged in as</small>
                        <div className="fw-semibold">{userName}</div>
                    </div>
                </div>

                <nav className="flex-grow-1 p-3">
                    <ul className="nav flex-column gap-2">
                        <li className="nav-item">
                            <Link
                                to="/dashboard/home"
                                className="nav-link text-white d-flex align-items-center p-3 rounded smooth-transition hover-bg-secondary"
                            >
                                <i className="bi bi-house-door fs-5 me-3"></i>
                                <span className="fw-semibold">Dashboard</span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                to="/dashboard/sewa"
                                className="nav-link text-white d-flex align-items-center p-3 rounded smooth-transition hover-bg-secondary"
                            >
                                <i className="bi bi-phone fs-5 me-3"></i>
                                <span className="fw-semibold">Kelola Sewa</span>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                to="/dashboard/user"
                                className="nav-link text-white d-flex align-items-center p-3 rounded smooth-transition hover-bg-secondary"
                            >
                                <i className="bi bi-people fs-5 me-3"></i>
                                <span className="fw-semibold">Kelola User</span>
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="p-3 border-top border-white border-opacity-10">
                    <button
                        className="btn btn-light w-100 fw-semibold shadow-sm"
                        onClick={handleLogout}
                    >
                        <i className="bi bi-box-arrow-right me-2"></i>
                        Logout
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-grow-1 overflow-auto">
                {/* NAVBAR FOR MOBILE */}
                <nav className="navbar navbar-dark gradient-bg-purple d-lg-none shadow">
                    <div className="container-fluid">
                        <button
                            className="navbar-toggler border-0"
                            type="button"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <span className="navbar-brand mb-0 h1 fw-bold">Admin Panel</span>
                    </div>
                </nav>

                <div className="container-fluid p-4">
                    <Routes>
                        <Route index element={<Navigate to="home" replace />} />
                        <Route path="home" element={<Home />} />
                        <Route path="sewa" element={<Sewa />} />
                        <Route path="user" element={<User />} />
                        <Route path="user/tambah" element={<TambahUser />} />
                        <Route path="user/edit/:id" element={<EditUser />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
