import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { userAPI } from "../services/api";

function EditUser() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form, setForm] = useState({
        nama: "",
        email: "",
        password: "",
        role: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        fetchUser();
    }, [id]);

    const fetchUser = async () => {
        try {
            setFetching(true);
            const data = await userAPI.getById(id);
            setForm({
                nama: data.nama,
                email: data.email,
                password: "",
                role: data.role || "pengunjung"
            });
        } catch (err) {
            setError("Gagal memuat data user: " + err.message);
        } finally {
            setFetching(false);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await userAPI.update(id, form);
            alert("Profil user berhasil diperbarui!");
            navigate("/dashboard/user");
        } catch (err) {
            setError("Gagal mengubah user: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="py-40 text-center animate-pulse">
                <div className="spinner-border text-slate-300" role="status"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto animate__animated animate__fadeInUp">
            <div className="mb-10 flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Edit Pengguna</h1>
                    <p className="text-slate-500 font-medium italic">Modifikasi hak akses atau profil user.</p>
                </div>
                <Link to="/dashboard/user" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-slate-200 text-slate-400 hover:text-slate-900 transition-all shadow-sm no-underline">
                    <i className="bi bi-arrow-left fs-4"></i>
                </Link>
            </div>

            {error && (
                <div className="p-4 mb-8 bg-red-50 border border-red-100 rounded-2xl text-red-700 font-bold flex items-center">
                    <i className="bi bi-exclamation-circle-fill mr-3"></i>
                    {error}
                </div>
            )}

            <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                <div className="p-10 lg:p-14">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-8">
                            <div className="col-md-6 text-slate-400">
                                <label className="block text-xs font-black uppercase tracking-widest mb-3 ms-1">Nama Lengkap</label>
                                <input
                                    type="text"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 outline-none"
                                    name="nama"
                                    value={form.nama}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ms-1">Alamat Email</label>
                                <input
                                    type="email"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 outline-none"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ms-1">Level Akses Sistem</label>
                                <select
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 outline-none cursor-pointer"
                                    name="role"
                                    value={form.role}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="pengunjung">Pengunjung (Guest)</option>
                                    <option value="petugas">Petugas (Staff)</option>
                                    <option value="admin">Administrator (Full)</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ms-1">Password Baru (Optional)</label>
                                <input
                                    type="password"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 outline-none"
                                    name="password"
                                    placeholder="Kosongkan jika tidak diganti"
                                    value={form.password}
                                    onChange={handleChange}
                                    minLength={6}
                                />
                            </div>

                            <div className="col-12 pt-6">
                                <div className="flex items-center gap-4">
                                    <button
                                        type="submit"
                                        className="px-12 py-4 bg-slate-900 hover:bg-indigo-600 text-white font-black rounded-2xl transition-all shadow-xl shadow-slate-200 hover:shadow-indigo-200 active:scale-95 disabled:opacity-50"
                                        disabled={loading}
                                    >
                                        {loading ? "MENYIMPAN..." : "PERBARUI PROFIL"}
                                    </button>
                                    <Link to="/dashboard/user" className="px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-black rounded-2xl transition-all active:scale-95 no-underline">
                                        KEMBALI
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default EditUser;
