import { useState, useEffect } from "react";
import { sewaAPI } from "../services/api";

function Sewa() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [keterangan, setKeterangan] = useState("");

  const userRole = localStorage.getItem("userRole");
  const userId = localStorage.getItem("userId");
  const userName = localStorage.getItem("userName");

  const [form, setForm] = useState({
    user_id: userId,
    nama: userName,
    iphone: "",
    tanggal: "",
    status: "Dipinjam",
    status_pengajuan: "pending"
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Buat seluruh user (admin, petugas, pengunjung) bisa melihat semua data
      const result = await sewaAPI.getAll();
      setData(result);
    } catch (err) {
      setError("Gagal memuat data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingId) {
        await sewaAPI.update(editingId, form);
        alert("Data berhasil diubah!");
        setEditingId(null);
      } else {
        // Otomatis set user_id dan nama pengaju jika role pengunjung
        const submitData = {
          ...form,
          user_id: userId,
          nama: userRole === 'pengunjung' ? userName : form.nama,
          status_pengajuan: 'pending'
        };
        await sewaAPI.create(submitData);
        alert("Pengajuan sewa berhasil dikirim!");
      }

      setForm({ user_id: userId, nama: userName, iphone: "", tanggal: "", status: "Dipinjam", status_pengajuan: "pending" });
      fetchData();
    } catch (err) {
      setError("Gagal menyimpan data: " + err.message);
    }
  };

  const handleApprove = async (id) => {
    try {
      await sewaAPI.approve(id, userId, keterangan);
      alert("Pengajuan disetujui!");
      setKeterangan("");
      fetchData();
    } catch (err) {
      setError("Gagal menyetujui: " + err.message);
    }
  };

  const handleReject = async (id) => {
    try {
      await sewaAPI.reject(id, userId, keterangan);
      alert("Pengajuan ditolak!");
      setKeterangan("");
      fetchData();
    } catch (err) {
      setError("Gagal menolak: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;
    try {
      await sewaAPI.delete(id);
      alert("Data berhasil dihapus!");
      fetchData();
    } catch (err) {
      setError("Gagal menghapus data: " + err.message);
    }
  };

  return (
    <div className="animate__animated animate__fadeIn">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">
          <i className="bi bi-phone-vibrate-fill text-indigo-600 mr-3"></i>
          Manajemen Sewa
        </h1>
        <p className="text-slate-500 font-medium">
          Pantau status dan riwayat peminjaman perangkat secara real-time.
        </p>
      </div>

      {error && (
        <div className="p-4 mb-6 bg-red-50 border border-red-100 rounded-2xl flex items-center text-red-700 animate__animated animate__shakeX">
          <i className="bi bi-exclamation-octagon-fill fs-4 mr-3"></i>
          <span className="font-bold">{error}</span>
          <button onClick={() => setError("")} className="ml-auto bg-white/50 hover:bg-white p-1 rounded-lg transition-colors">
            <i className="bi bi-x fs-4"></i>
          </button>
        </div>
      )}

      {/* FORM PENGUNJUNG / ADMIN (Tambah) */}
      {(userRole === 'pengunjung' || userRole === 'admin') && (
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden mb-12 animate__animated animate__slideInDown">
          <div className="px-8 py-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex justify-between items-center text-sm font-black uppercase tracking-widest">
            <span>
              <i className="bi bi-pencil-square mr-2"></i>
              {userRole === 'pengunjung' ? 'Form Pengajuan Baru' : 'Input Data Sewa'}
            </span>
            <span className="bg-white/10 px-3 py-1 rounded-full text-[10px]">Secure Process</span>
          </div>
          <div className="p-8 lg:p-10">
            <form onSubmit={handleSubmit}>
              <div className="row g-6">
                {userRole === 'admin' && (
                  <div className="col-md-6">
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ms-1">Nama Penyewa</label>
                    <input
                      type="text"
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 outline-none"
                      name="nama"
                      placeholder="Masukkan nama"
                      value={form.nama}
                      onChange={handleChange}
                      required
                    />
                  </div>
                )}

                <div className="col-md-6">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ms-1">Pilih Perangkat</label>
                  <select
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 outline-none cursor-pointer"
                    name="iphone"
                    value={form.iphone}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- PilihiPhone --</option>
                    <option>iPhone 11 Pro</option>
                    <option>iPhone 12 Pro Max</option>
                    <option>iPhone 13 Mini</option>
                    <option>iPhone 14 Pro</option>
                    <option>iPhone 15 Pro Max</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ms-1">Tanggal Sewa</label>
                  <input
                    type="date"
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 outline-none"
                    name="tanggal"
                    value={form.tanggal}
                    onChange={handleChange}
                    required
                  />
                </div>

                {userRole === 'admin' && (
                  <div className="col-md-6">
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ms-1">Status Barang</label>
                    <select
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-slate-700 outline-none cursor-pointer"
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option>Dipinjam</option>
                      <option>Selesai</option>
                    </select>
                  </div>
                )}

                <div className="col-12 mt-8">
                  <button type="submit" className="px-10 py-4 bg-slate-900 hover:bg-indigo-600 text-white font-black rounded-2xl transition-all shadow-xl shadow-slate-200 hover:shadow-indigo-200 active:scale-95 flex items-center space-x-3">
                    <i className="bi bi-send-fill fs-5"></i>
                    <span>{editingId ? "Update Data" : (userRole === 'pengunjung' ? "Kirim Pengajuan" : "Simpan Data")}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TABLE DATA */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center sm:flex-row flex-col gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Riwayat & Status</h3>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">Daftar transaksi sewa perangkat</p>
          </div>
          {(userRole === 'petugas' || userRole === 'admin') && (
            <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
              <input
                type="text"
                placeholder="Keterangan (opsional)..."
                className="bg-transparent border-0 px-4 py-1.5 text-xs font-bold outline-none text-slate-600 w-48"
                value={keterangan}
                onChange={(e) => setKeterangan(e.target.value)}
              />
            </div>
          )}
        </div>

        <div className="p-0">
          {loading ? (
            <div className="py-20 text-center animate-pulse">
              <div className="spinner-border text-slate-300" role="status"></div>
              <p className="mt-4 text-slate-400 font-black uppercase text-xs tracking-widest">Sinkronisasi Database...</p>
            </div>
          ) : data.length === 0 ? (
            <div className="py-24 text-center">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="bi bi-folder2-open text-slate-200 text-5xl"></i>
              </div>
              <h4 className="text-slate-400 font-black">Data Tidak Ditemukan</h4>
              <p className="text-slate-300 text-sm font-bold uppercase mt-2">Belum ada aktivitas transaksi terdaftar</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="bg-slate-50/50">
                  <tr className="text-slate-400 text-[10px] uppercase font-black tracking-widest border-0">
                    <th className="px-8 py-4">Informasi User</th>
                    <th className="px-4 py-4">Perangkat</th>
                    <th className="px-4 py-4">Tanggal Poling</th>
                    <th className="px-4 py-4">Status ACC</th>
                    <th className="px-8 py-4 text-end">Konfirmasi</th>
                  </tr>
                </thead>
                <tbody className="border-0">
                  {data.map((item) => (
                    <tr key={item.id} className="border-b border-slate-100 group transition-all duration-300 hover:bg-slate-50/50">
                      <td className="px-8 py-5">
                        <div className="flex items-center">
                          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center font-black text-lg text-indigo-600 mr-4 group-hover:scale-110 transition-transform">
                            {item.nama.charAt(0)}
                          </div>
                          <div>
                            <div className="font-black text-slate-900 text-sm tracking-tight">{item.nama}</div>
                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">ID-{item.id.toString().padStart(4, '0')}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <span className="inline-flex items-center px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-sm font-black text-slate-700 text-xs">
                          <i className="bi bi-phone mr-2 text-indigo-500"></i>
                          {item.iphone}
                        </span>
                      </td>
                      <td className="px-4 py-5">
                        <div className="text-sm font-bold text-slate-600">{new Date(item.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                      </td>
                      <td className="px-4 py-5">
                        <span
                          className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all shadow-sm ${item.status_pengajuan === "approved" ? "badge-approved" :
                            item.status_pengajuan === "rejected" ? "badge-rejected" :
                              "badge-pending"
                            }`}
                        >
                          {item.status_pengajuan}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-end">
                        <div className="flex justify-end space-x-2">
                          {/* Aksi Persetujuan (Admin/Petugas) */}
                          {item.status_pengajuan === 'pending' && (userRole === 'admin' || userRole === 'petugas') && (
                            <>
                              <button
                                className="w-10 h-10 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-all shadow-lg shadow-emerald-500/30 flex items-center justify-center active:scale-90"
                                onClick={() => handleApprove(item.id)}
                                title="Setujui"
                              >
                                <i className="bi bi-check-lg fs-5"></i>
                              </button>
                              <button
                                className="w-10 h-10 rounded-xl bg-rose-500 hover:bg-rose-600 text-white transition-all shadow-lg shadow-rose-500/30 flex items-center justify-center active:scale-90"
                                onClick={() => handleReject(item.id)}
                                title="Tolak"
                              >
                                <i className="bi bi-x-lg fs-5"></i>
                              </button>
                            </>
                          )}

                          {/* Aksi Management (Admin Only) */}
                          {userRole === 'admin' && (
                            <button
                              className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-900 text-slate-400 hover:text-white transition-all shadow-sm flex items-center justify-center active:scale-90"
                              onClick={() => handleDelete(item.id)}
                              title="Hapus"
                            >
                              <i className="bi bi-trash-fill text-xs"></i>
                            </button>
                          )}

                          {item.status_pengajuan !== 'pending' && (
                            <div className="text-slate-300">
                              <i className="bi bi-lock-fill fs-5"></i>
                            </div>
                          )}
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

export default Sewa;
