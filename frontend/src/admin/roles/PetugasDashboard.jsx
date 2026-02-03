import { Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import Home from "../Home";
import Sewa from "../sewa";
// Note: Petugas doesn't have User management access

function PetugasDashboard() {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const userName = localStorage.getItem("userName") || "Petugas";

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div className="d-flex vh-100 overflow-hidden bg-slate-50 text-slate-900">
            {/* SIDEBAR */}
            <aside
                className={`bg-slate-900 text-white d-flex flex-column shadow-2xl transition-all duration-300 ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                    }`}
                style={{ width: "280px", minHeight: "100vh" }}
            >
                <div className="p-6 border-b border-slate-800">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="bg-indigo-600 rounded-lg p-2 shadow-lg shadow-indigo-500/20">
                            <i className="bi bi-shield-lock fs-4"></i>
                        </div>
                        <div>
                            <h5 className="mb-0 font-bold tracking-tight text-lg">Petugas Hub</h5>
                            <span className="text-[10px] uppercase font-black text-indigo-400 tracking-widest">Verification Access</span>
                        </div>
                    </div>
                    <div className="mt-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                        <small className="text-slate-400 block text-xs font-semibold mb-1">Signed in as</small>
                        <div className="font-bold truncate text-slate-100">{userName}</div>
                    </div>
                </div>

                <nav className="flex-grow p-4 overflow-y-auto">
                    <ul className="space-y-2">
                        <li>
                            <Link
                                to="/dashboard/home"
                                className="flex items-center p-3 rounded-xl transition-all duration-200 group hover:bg-slate-800 text-slate-300 hover:text-white"
                            >
                                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 group-hover:bg-indigo-600/20 group-hover:text-indigo-400 transition-colors mr-3">
                                    <i className="bi bi-grid-1x2-fill fs-5"></i>
                                </div>
                                <span className="font-semibold text-sm">Overview</span>
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/dashboard/sewa"
                                className="flex items-center p-3 rounded-xl transition-all duration-200 group hover:bg-slate-800 text-slate-300 hover:text-white"
                            >
                                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-colors mr-3">
                                    <i className="bi bi-check2-circle fs-5"></i>
                                </div>
                                <span className="font-semibold text-sm">Persetujuan Sewa</span>
                                <span className="ml-auto bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded-full animate-pulse">ACTION</span>
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                    <button
                        className="flex items-center justify-center w-100 py-3 rounded-xl bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white font-bold transition-all duration-200 border border-red-600/20 hover:border-red-600 shadow-lg shadow-red-900/10"
                        onClick={handleLogout}
                    >
                        <i className="bi bi-box-arrow-right mr-2"></i>
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-grow overflow-auto relative">
                <div className="absolute top-0 left-0 w-full h-64 bg-slate-900 pointer-events-none -z-10 lg:hidden"></div>

                {/* NAVBAR FOR MOBILE */}
                <nav className="navbar navbar-dark bg-slate-900 d-lg-none sticky-top shadow-md px-3 py-4">
                    <div className="container-fluid">
                        <button
                            className="navbar-toggler border-0 p-0 focus:outline-none"
                            type="button"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            <i className="bi bi-list fs-1 text-slate-100"></i>
                        </button>
                        <span className="navbar-brand mb-0 h4 font-black text-slate-100 tracking-tighter">PETUGAS PANEL</span>
                    </div>
                </nav>

                <div className="p-6 lg:p-10 max-w-7xl mx-auto">
                    <Routes>
                        <Route index element={<Navigate to="home" replace />} />
                        <Route path="home" element={<Home />} />
                        <Route path="sewa" element={<Sewa />} />
                        {/* Petugas gets no user management routes */}
                        <Route path="*" element={<Navigate to="home" replace />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}

export default PetugasDashboard;
