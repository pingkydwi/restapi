// controllers/userController.js
const pool = require("../config/db");

// GET ALL USERS
exports.getUsers = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET USER BY ID
exports.getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query("SELECT * FROM users WHERE id=$1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CREATE USER
exports.createUser = async (req, res) => {
  try {
    const { nama, email, password, no_hp, tanggal_daftar } = req.body;
    await pool.query(
      `INSERT INTO users (nama,email,password,no_hp,tanggal_daftar)
       VALUES ($1,$2,$3,$4,$5)`,
      [nama, email, password, no_hp, tanggal_daftar]
    );
    res.json({ message: "User berhasil dibuat" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE USER
exports.updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const { nama, email, password, no_hp } = req.body;
    const result = await pool.query(
      `UPDATE users SET nama=$1, email=$2, password=$3, no_hp=$4 WHERE id=$5`,
      [nama, email, password, no_hp, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }
    res.json({ message: "User berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE USER
exports.deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query("DELETE FROM users WHERE id=$1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }
    res.json({ message: "User berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};