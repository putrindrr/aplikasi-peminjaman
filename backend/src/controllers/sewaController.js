const Sewa = require("../models/sewaModel");

// Get all sewa
const index = (req, res) => {
    Sewa.getAllSewa((err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.length === 0) {
            return res.status(200).json([]);
        }

        res.status(200).json(result);
    });
};

// Get sewa by ID
const show = (req, res) => {
    const { id } = req.params;

    Sewa.getSewaById(id, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Data sewa tidak ditemukan" });
        }

        res.status(200).json(result[0]);
    });
};

// Create new sewa
const store = (req, res) => {
    const { user_id, nama, iphone, tanggal, status, status_pengajuan } = req.body;

    // Validasi input
    if (!nama || !iphone || !tanggal || !status) {
        return res.status(400).json({
            message: "Field wajib: nama, iphone, tanggal, status"
        });
    }

    const data = { user_id, nama, iphone, tanggal, status, status_pengajuan };

    Sewa.insertSewa(data, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Data sewa berhasil disimpan",
            sewaId: result.insertId
        });
    });
};

// Update sewa
const update = (req, res) => {
    const { id } = req.params;
    const { nama, iphone, tanggal, status } = req.body;

    // Validasi input
    if (!nama || !iphone || !tanggal || !status) {
        return res.status(400).json({
            message: "Field wajib: nama, iphone, tanggal, status"
        });
    }

    const data = { nama, iphone, tanggal, status };

    Sewa.updateSewa(id, data, (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json({ message: "Data sewa berhasil diubah" });
    });
};

// Delete sewa
const destroy = (req, res) => {
    const { id } = req.params;

    Sewa.deleteSewa(id, (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json({ message: "Data sewa berhasil dihapus" });
    });
};

// Get pending pengajuan (for Petugas/Admin)
const getPending = (req, res) => {
    Sewa.getPendingPengajuan((err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json(result);
    });
};

// Get user's own pengajuan (for Pengunjung)
const getMyPengajuan = (req, res) => {
    const { user_id } = req.query;

    if (!user_id) {
        return res.status(400).json({ message: "user_id required" });
    }

    Sewa.getUserPengajuan(user_id, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json(result);
    });
};

// Approve pengajuan
const approve = (req, res) => {
    const { id } = req.params;
    const { approved_by, keterangan } = req.body;

    if (!approved_by) {
        return res.status(400).json({ message: "approved_by required" });
    }

    Sewa.approvePengajuan(id, approved_by, keterangan || '', (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json({ message: "Pengajuan berhasil disetujui" });
    });
};

// Reject pengajuan
const reject = (req, res) => {
    const { id } = req.params;
    const { approved_by, keterangan } = req.body;

    if (!approved_by) {
        return res.status(400).json({ message: "approved_by required" });
    }

    Sewa.rejectPengajuan(id, approved_by, keterangan || '', (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json({ message: "Pengajuan ditolak" });
    });
};

module.exports = {
    index,
    show,
    store,
    update,
    destroy,
    getPending,
    getMyPengajuan,
    approve,
    reject
};
