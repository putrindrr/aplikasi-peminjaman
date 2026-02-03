import { useState, useEffect } from "react";
import { sewaAPI, userAPI } from "../services/api";
import { Link } from "react-router-dom";

export default function Home() {
  const [stats, setStats] = useState({
    totalSewa: 0,
    dipinjam: 0,
    selesai: 0,
    totalUsers: 0,
    pending: 0
  });
  const [recentSewa, setRecentSewa] = useState([]);
  const [loading, setLoading] = useState(true);
  const userRole = localStorage.getItem("userRole");
  const userName = localStorage.getItem("userName");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const sewaData = await sewaAPI.getAll();
      const dipinjam = sewaData.filter((s) => s.status === "Dipinjam" && s.status_pengajuan === "approved").length;
      const selesai = sewaData.filter((s) => s.status === "Selesai").length;
      const pending = sewaData.filter((s) => s.status_pengajuan === "pending").length;

      let totalUsers = 0;
      if (userRole === 'admin') {
        const userData = await userAPI.getAll();
        totalUsers = userData.length;
      }

      setStats({
        totalSewa: sewaData.length,
        dipinjam,
        selesai,
        totalUsers,
        pending
      });

      setRecentSewa(sewaData.slice(0, 6));
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        <p className="mt-4 text-slate-500 font-medium">Memuat dashboard...</p>
      </div>
    );
  }

  return (
    <div className="animate__animated animate__fadeIn">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 mb-10 shadow-2xl shadow-slate-200">
        <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
          <i className="bi bi-phone-fill text-[150px] rotate-12"></i>
        </div>
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-[10px] font-black tracking-widest uppercase mb-4">Dashboard Overview</span>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
            Halo, <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">{userName}</span>!
          </h1>
          <p className="text-slate-400 max-w-lg text-lg font-medium leading-relaxed">
            {userRole === 'admin' ? 'Selamat datang kembali di pusat kendali. Pantau seluruh aktivitas peminjaman di sini.' :
              userRole === 'petugas' ? 'Pantau pengajuan masuk dan bantu verifikasi peminjaman hari ini.' :
                'Temukan iPhone impianmu dan ajukan peminjaman sekarang.'}
          </p>

          {userRole === 'pengunjung' && (
            <Link to="/dashboard/sewa" className="mt-6 inline-flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-black px-6 py-3 rounded-2xl transition-all shadow-lg shadow-emerald-500/30 active:scale-95 no-underline">
              <span>Mulai Peminjaman</span>
              <i className="bi bi-arrow-right-short fs-4"></i>
            </Link>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard
          icon="bi-journal-check"
          title="Total Transaksi"
          value={stats.totalSewa}
          color="bg-white"
          textColor="text-slate-900"
          footer="Seluruh riwayat"
        />
        <StatCard
          icon="bi-hourglass-split"
          title="Sewa Aktif"
          value={stats.dipinjam}
          color="bg-white"
          textColor="text-slate-900"
          footer="Masih dipinjam"
        />
        <StatCard
          icon="bi-patch-check-fill"
          title="Proses Selesai"
          value={stats.selesai}
          color="bg-white"
          textColor="text-slate-900"
          footer="Telah dikembalikan"
        />
        {userRole === 'admin' || userRole === 'petugas' ? (
          <StatCard
            icon="bi-envelope-exclamation-fill"
            title="Menunggu ACC"
            value={stats.pending}
            color="bg-white"
            textColor="text-slate-900"
            footer="Segera verifikasi"
            accentColor="bg-orange-500"
          />
        ) : (
          <StatCard
            icon="bi-person-fill"
            title="Kelola User"
            value={stats.totalUsers}
            color="bg-white"
            textColor="text-slate-900"
            footer="Total Pengguna"
            accentColor="bg-indigo-500"
            hidden={userRole !== 'admin'}
          />
        )}
      </div>

      <div className="row g-6">
        {/* Table Section */}
        <div className="col-lg-8">
          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden h-100">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Aktivitas Terkini</h3>
                <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">Update peminjaman terakhir</p>
              </div>
              <Link to="/dashboard/sewa" className="text-xs bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl font-black text-slate-600 transition-colors no-underline">
                LIHAT SEMUA
              </Link>
            </div>
            <div className="p-4">
              {recentSewa.length === 0 ? (
                <div className="py-20 text-center">
                  <i className="bi bi-inbox text-slate-200 text-6xl"></i>
                  <p className="text-slate-400 font-bold mt-4">Belum ada aktivitas</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-borderless align-middle mb-0">
                    <thead>
                      <tr className="text-slate-400 text-[10px] uppercase font-black tracking-widest">
                        <th className="px-4 py-3">Penyewa</th>
                        <th className="px-4 py-3">Perangkat</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-end">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentSewa.map((sewa) => (
                        <tr key={sewa.id} className="hover:bg-slate-50/50 transition-colors rounded-2xl group">
                          <td className="px-4 py-4">
                            <div className="flex items-center">
                              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-black text-slate-600 mr-3 border border-slate-200 shadow-sm">
                                {sewa.nama.charAt(0)}
                              </div>
                              <div>
                                <div className="font-bold text-slate-900 text-sm">{sewa.nama}</div>
                                <div className="text-[10px] text-slate-400 font-bold uppercase">{new Date(sewa.tanggal).toLocaleDateString('id-ID')}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
                              <i className="bi bi-phone mr-1.5"></i>
                              {sewa.iphone}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${sewa.status_pengajuan === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                                sewa.status_pengajuan === 'rejected' ? 'bg-rose-100 text-rose-700' :
                                  'bg-amber-100 text-amber-700'
                              }`}>
                              {sewa.status_pengajuan}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-end">
                            <Link to="/dashboard/sewa" className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-slate-100 text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all shadow-sm">
                              <i className="bi bi-chevron-right fs-6"></i>
                            </Link>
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

        {/* Sidebar Mini Section */}
        <div className="col-lg-4">
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-200 mb-6">
            <h4 className="font-black text-xl mb-6">Butuh Bantuan?</h4>
            <p className="text-indigo-100 text-sm font-medium mb-8 leading-relaxed">
              Kami siap membantu jika Anda mengalami kendala pada sistem peminjaman atau perangkat.
            </p>
            <button className="w-full py-3.5 rounded-2xl bg-white text-indigo-600 font-black text-sm hover:bg-indigo-50 transition-colors shadow-lg active:scale-95">
              Hubungi Admin
            </button>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
            <h4 className="font-black text-slate-900 text-lg mb-6 tracking-tight">Pengingat</h4>
            <div className="space-y-4">
              <ReminderItem icon="bi-info-circle-fill" color="text-amber-500" title="Verifikasi Email" desc="Pastikan email anda valid." />
              <ReminderItem icon="bi-calendar-event-fill" color="text-indigo-500" title="Jadwal Pengembalian" desc="Harap kembalikan tepat waktu." />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color, textColor, footer, accentColor = "bg-slate-900", hidden = false }) {
  if (hidden) return null;
  return (
    <div className={`p-6 rounded-[2rem] shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 group ${color}`}>
      <div className="flex justify-between items-start mb-6">
        <div className={`w-14 h-14 rounded-2xl ${accentColor} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
          <i className={`bi ${icon} fs-3`}></i>
        </div>
        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Live Status</span>
      </div>
      <div>
        <p className="text-xs font-black text-slate-400 uppercase tracking-wider mb-1">{title}</p>
        <h2 className={`text-4xl font-black mb-2 ${textColor}`}>{value}</h2>
        <div className="h-1 w-8 bg-slate-100 rounded-full mb-3 group-hover:w-16 transition-all duration-500"></div>
        <p className="text-[10px] font-bold text-slate-400 uppercase">{footer}</p>
      </div>
    </div>
  );
}

function ReminderItem({ icon, color, title, desc }) {
  return (
    <div className="flex items-start p-3 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer group">
      <div className={`${color} mt-0.5 mr-3 group-hover:scale-110 transition-transform`}>
        <i className={`bi ${icon} fs-5`}></i>
      </div>
      <div>
        <div className="font-black text-slate-800 text-sm tracking-tight">{title}</div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{desc}</div>
      </div>
    </div>
  );
}
