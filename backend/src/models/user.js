const koneksi = require("./db");
const bcrypt = require("bcryptjs");

const selectUsers = (callback) => {
  const q = "SELECT id, nama, email, role FROM users";
  koneksi.query(q, callback);
};

const insertUser = (nama, email, password, role = 'pengunjung', callback) => {
  if (password) {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const q = "INSERT INTO users(nama, email, password, role) VALUES (?,?,?,?)";
    koneksi.query(q, [nama, email, hashedPassword, role], callback);
  } else {
    console.error("password harus di isi")
  }
};

const selectUsersById = (id, callback) => {
  const q = "SELECT id, nama, email, role FROM users WHERE id = ?";
  koneksi.query(q, [id], callback);
};

const updateUser = (id, nama, email, password, role, callback) => {
  if (password) {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const q = "UPDATE users SET nama=?, email=?, password=?, role=? WHERE id=?";
    koneksi.query(q, [nama, email, hashedPassword, role, id], callback);
  } else {
    const q = "UPDATE users SET nama=?, email=?, role=? WHERE id=?";
    koneksi.query(q, [nama, email, role, id], callback);
  }
}

const deleteUser = (id, callback) => {
  const q = "DELETE FROM users where id =?";
  koneksi.query(q, [id], callback);
};

const loginUser = (email, password, callback) => {
  const q = "SELECT * FROM users WHERE email = ?";
  koneksi.query(q, [email], (err, result) => {
    if (err) return callback(err, null);

    if (result.length === 0) {
      return callback(null, []);
    }

    const user = result[0];

    // bandingkan password input dengan hash di DB
    const isMatch = bcrypt.compareSync(password, user.password);

    if (!isMatch) {
      return callback(null, []);
    }

    // login berhasil - hapus password dari response
    delete user.password;
    callback(null, [user]);
  });
};

module.exports = { selectUsers, insertUser, selectUsersById, updateUser, deleteUser, loginUser }