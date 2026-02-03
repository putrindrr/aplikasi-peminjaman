import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { userAPI } from "../services/api";

function User() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await userAPI.getAll();
            setUsers(data);
        } catch (err) {
            setError("Gagal memuat data user: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Yakin ingin menghapus user ini?")) return;

        try {
            await userAPI.delete(id);
            alert("User berhasil dihapus!");
            fetchUsers();
        } catch (err) {
            setError("Gagal menghapus user: " + err.message);
        }
    };

    return (
        <div className="animate__animated animate__fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">
                        <i className="bi bi-people-fill text-indigo-600 mr-3"></i>
                        Database Pengguna
                    </h1>
                    <p className="text-slate-500 font-medium">Kelola hak akses dan identitas seluruh anggota sistem.</p>
                </div>
                <Link to="/dashboard/user/tambah" className="px-8 py-4 bg-slate-900 hover:bg-indigo-600 text-white font-black rounded-2xl transition-all shadow-xl shadow-slate-200 hover:shadow-indigo-200 active:scale-95 flex items-center space-x-3 no-underline">
                    <i className="bi bi-person-plus-fill fs-5"></i>
                    <span>Tambah User Baru</span>
                </Link>
            </div>

            {error && (
                <div className="p-4 mb-8 bg-red-50 border border-red-100 rounded-2xl flex items-center text-red-700 font-bold">
                    <i className="bi bi-exclamation-triangle-fill mr-3"></i>
                    {error}
                </div>
            )}

            <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-8 border-b border-slate-100">
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Master User</h3>
                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">Total terdaftar: {users.length}</p>
                </div>

                <div className="p-0">
                    {loading ? (
                        <div className="py-24 text-center">
                            <div className="spinner-border text-slate-200" role="status"></div>
                        </div>
                    ) : users.length === 0 ? (
                        <div className="py-24 text-center text-slate-400 italic font-bold">
                            Belum ada data user terdaftar
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-slate-50/50">
                                    <tr className="text-slate-400 text-[10px] uppercase font-black tracking-widest border-0">
                                        <th className="px-8 py-4">User</th>
                                        <th className="px-4 py-4">Kontak Email</th>
                                        <th className="px-4 py-4">Level Akses</th>
                                        <th className="px-8 py-4 text-end">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="border-0">
                                    {users.map((user) => (
                                        <tr key={user.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50/50 group">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center">
                                                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center font-black text-indigo-600 mr-4 shadow-sm group-hover:scale-110 transition-transform">
                                                        {user.nama.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <div className="font-black text-slate-900 tracking-tight">{user.nama}</div>
                                                        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">UID-00{user.id}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-5">
                                                <div className="text-sm font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl inline-block">{user.email}</div>
                                            </td>
                                            <td className="px-4 py-5">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${user.role === 'admin' ? 'bg-indigo-600 text-white' :
                                                        user.role === 'petugas' ? 'bg-amber-400 text-amber-900' :
                                                            'bg-slate-200 text-slate-600'
                                                    }`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5 text-end">
                                                <div className="flex justify-end space-x-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Link
                                                        to={`/dashboard/user/edit/${user.id}`}
                                                        className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-lg transition-all no-underline"
                                                        title="Edit"
                                                    >
                                                        <i className="bi bi-pencil-fill xs"></i>
                                                    </Link>
                                                    <button
                                                        className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200 hover:shadow-lg transition-all"
                                                        onClick={() => handleDelete(user.id)}
                                                        title="Hapus"
                                                    >
                                                        <i className="bi bi-trash-fill xs"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default User;
