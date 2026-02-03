import { Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import Home from "../Home";
import Sewa from "../sewa";

function PengunjungDashboard() {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const userName = localStorage.getItem("userName") || "Pengunjung";

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div className="d-flex vh-100 overflow-hidden bg-slate-50">
            {/* SIDEBAR */}
            <aside
                className={`bg-white text-slate-900 d-flex flex-column border-r border-slate-200 transition-all duration-300 ease-in-out shadow-sm ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                    }`}
                style={{ width: "280px", minHeight: "100vh" }}
            >
                <div className="p-6">
                    <div className="flex items-center space-x-3 mb-8">
                        <div className="bg-emerald-500 rounded-xl p-2 shadow-lg shadow-emerald-500/20">
                            <i className="bi bi-person-check-fill text-white fs-4"></i>
                        </div>
                        <div>
                            <h5 className="mb-0 font-black tracking-tight text-slate-900">Member Bar</h5>
                            <span className="text-[10px] uppercase font-bold text-emerald-600 tracking-widest">Customer Area</span>
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                        <div className="w-16 h-16 bg-gradient-to-tr from-emerald-400 to-teal-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white shadow-inner">
                            <span className="text-xl font-black">{userName.charAt(0)}</span>
                        </div>
                        <div className="font-bold truncate text-slate-800 text-sm mb-1">{userName}</div>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-full uppercase">Premium Member</span>
                    </div>
                </div>

                <nav className="flex-grow px-4 pb-4 overflow-y-auto">
                    <ul className="space-y-1.5">
                        <li>
                            <Link
                                to="/dashboard/home"
                                className="flex items-center p-3.5 rounded-xl transition-all duration-200 group text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                            >
                                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 group-hover:bg-white group-hover:shadow-sm transition-all mr-3 text-slate-500 group-hover:text-emerald-600">
                                    <i className="bi bi-house-door-fill fs-5"></i>
                                </div>
                                <span className="font-bold text-sm tracking-tight">Home Overview</span>
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/dashboard/sewa"
                                className="flex items-center p-3.5 rounded-xl transition-all duration-200 group text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 font-bold"
                            >
                                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 group-hover:bg-white group-hover:shadow-sm transition-all mr-3 text-slate-500 group-hover:text-emerald-600">
                                    <i className="bi bi-plus-square-fill fs-5"></i>
                                </div>
                                <span className="font-bold text-sm tracking-tight">Ajukan Sewa</span>
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="p-4 bg-slate-50/50 mt-auto">
                    <button
                        className="flex items-center justify-center w-full py-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-white font-black text-sm tracking-wide transition-all duration-300 hover:bg-slate-800 hover:scale-[1.02] hover:shadow-xl hover:shadow-slate-200 active:scale-95"
                        onClick={handleLogout}
                    >
                        <i className="bi bi-power mr-2"></i>
                        Logout
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-grow overflow-auto bg-slate-50/50">
                <nav className="navbar navbar-light bg-white d-lg-none sticky-top border-b border-slate-200 shadow-sm px-3 py-4">
                    <div className="container-fluid">
                        <button
                            className="navbar-toggler border-0 p-0"
                            type="button"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            <i className="bi bi-justify-left fs-1 text-slate-900"></i>
                        </button>
                        <span className="navbar-brand mb-0 h4 font-black text-slate-900 tracking-tighter">MEMBER HUB</span>
                    </div>
                </nav>

                <div className="p-6 lg:p-10 max-w-7xl mx-auto min-h-full">
                    <Routes>
                        <Route index element={<Navigate to="home" replace />} />
                        <Route path="home" element={<Home />} />
                        <Route path="sewa" element={<Sewa />} />
                        <Route path="*" element={<Navigate to="home" replace />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}

export default PengunjungDashboard;
