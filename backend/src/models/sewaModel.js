const db = require("./db");

const getAllSewa = (callback) => {
  db.query("SELECT s.*, u.nama as user_nama, a.nama as approved_by_nama FROM sewa s LEFT JOIN users u ON s.user_id = u.id LEFT JOIN users a ON s.approved_by = a.id ORDER BY s.id DESC", callback);
};

const getSewaById = (id, callback) => {
  const sql = "SELECT s.*, u.nama as user_nama, a.nama as approved_by_nama FROM sewa s LEFT JOIN users u ON s.user_id = u.id LEFT JOIN users a ON s.approved_by = a.id WHERE s.id = ?";
  db.query(sql, [id], callback);
};

const insertSewa = (data, callback) => {
  const sql = "INSERT INTO sewa (user_id, nama, iphone, tanggal, status, status_pengajuan) VALUES (?,?,?,?,?,?)";
  db.query(sql, [data.user_id, data.nama, data.iphone, data.tanggal, data.status, data.status_pengajuan || 'pending'], callback);
};

const updateSewa = (id, data, callback) => {
  const sql = "UPDATE sewa SET nama=?, iphone=?, tanggal=?, status=? WHERE id=?";
  db.query(sql, [data.nama, data.iphone, data.tanggal, data.status, id], callback);
};

const deleteSewa = (id, callback) => {
  const sql = "DELETE FROM sewa WHERE id = ?";
  db.query(sql, [id], callback);
};

// Get pending pengajuan (for Petugas/Admin)
const getPendingPengajuan = (callback) => {
  const sql = "SELECT s.*, u.nama as user_nama FROM sewa s LEFT JOIN users u ON s.user_id = u.id WHERE s.status_pengajuan = 'pending' ORDER BY s.id DESC";
  db.query(sql, callback);
};

// Get user's own pengajuan (for Pengunjung)
const getUserPengajuan = (userId, callback) => {
  const sql = "SELECT s.*, a.nama as approved_by_nama FROM sewa s LEFT JOIN users a ON s.approved_by = a.id WHERE s.user_id = ? ORDER BY s.id DESC";
  db.query(sql, [userId], callback);
};

// Approve pengajuan
const approvePengajuan = (id, approvedBy, keterangan, callback) => {
  const sql = "UPDATE sewa SET status_pengajuan='approved', approved_by=?, approved_at=NOW(), keterangan=? WHERE id=?";
  db.query(sql, [approvedBy, keterangan, id], callback);
};

// Reject pengajuan
const rejectPengajuan = (id, approvedBy, keterangan, callback) => {
  const sql = "UPDATE sewa SET status_pengajuan='rejected', approved_by=?, approved_at=NOW(), keterangan=? WHERE id=?";
  db.query(sql, [approvedBy, keterangan, id], callback);
};

module.exports = {
  getAllSewa,
  getSewaById,
  insertSewa,
  updateSewa,
  deleteSewa,
  getPendingPengajuan,
  getUserPengajuan,
  approvePengajuan,
  rejectPengajuan
};
