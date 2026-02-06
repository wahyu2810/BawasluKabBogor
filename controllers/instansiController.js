const db = require("../config/db");

// Ambil semua instansi
exports.getAll = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM instansi ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Tambah instansi
exports.create = async (req, res) => {
  if (!req.body || !req.body.nama_instansi) {
    return res.status(400).json({
      message: "nama_instansi wajib diisi"
    });
  }

  const { nama_instansi } = req.body;

  try {
    const result = await db.query(
      "INSERT INTO instansi (nama_instansi) VALUES ($1) RETURNING *",
      [nama_instansi]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update instansi
exports.update = async (req, res) => {
  const { id } = req.params;

  if (!req.body || !req.body.nama_instansi) {
    return res.status(400).json({
      message: "nama_instansi wajib diisi"
    });
  }

  const { nama_instansi } = req.body;

  try {
    const result = await db.query(
      "UPDATE instansi SET nama_instansi=$1 WHERE id=$2 RETURNING *",
      [nama_instansi, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Instansi tidak ditemukan"
      });
    }

    res.json({
      message: "Instansi diperbarui",
      data: result.rows[0]
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Hapus instansi
exports.remove = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.query(
      "DELETE FROM instansi WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Instansi tidak ditemukan"
      });
    }

    res.json({
      message: "Instansi dihapus",
      data: result.rows[0]
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};