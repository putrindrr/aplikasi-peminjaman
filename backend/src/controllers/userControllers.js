const User = require("../models/user");


const index = (req, res) => {
  User.selectUsers((err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "User kosong" });
    }

    res.status(200).json(result);
  });
};


const storeUser = (req, res) => {
  const { nama, email, password, role } = req.body;

  User.insertUser(nama, email, password, role || 'pengunjung', (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      message: "Berhasil disimpan",
      userId: result.insertId
    });
  });
};


const showUser = (req, res) => {
  const { id } = req.params;

  User.selectUsersById(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    res.status(200).json(result[0]);
  });
};


const updateUser = (req, res) => {
  const { id } = req.params;
  const { nama, email, password, role } = req.body;

  User.updateUser(id, nama, email, password, role, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(200).json({ message: "Data berhasil diubah" });
  });
};


const destroyUser = (req, res) => {
  const { id } = req.params;

  User.deleteUser(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(200).json({ message: "Data berhasil dihapus" });
  });
};

const login = (req, res) => {
  const { email, password } = req.body;

  // validasi input
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email dan password wajib diisi"
    });
  }

  User.loginUser(email, password, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Email atau password salah"
      });
    }

    // login berhasil
    res.status(200).json({
      success: true,
      message: "Login berhasil",
      user: result[0]
    });
  });
};

module.exports = {
  index,
  storeUser,
  showUser,
  updateUser,
  destroyUser,
  login
};

