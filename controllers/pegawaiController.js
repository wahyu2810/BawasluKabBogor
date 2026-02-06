const db = require("../config/db");

exports.getAll = async (req, res) => {
  const result = await db.query("SELECT * FROM pegawai ORDER BY id");
  res.json(result.rows);
};

exports.create = async (req, res) => {
  const { nama_pegawai } = req.body;
  const result = await db.query(
    "INSERT INTO pegawai (nama_pegawai) VALUES ($1) RETURNING *",
    [nama_pegawai]
  );
  res.json(result.rows[0]);
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { nama_pegawai } = req.body;

  await db.query(
    "UPDATE pegawai SET nama_pegawai=$1 WHERE id=$2",
    [nama_pegawai, id]
  );

  res.json({ message: "Pegawai diperbarui" });
};

exports.remove = async (req, res) => {
  const { id } = req.params;
  await db.query("DELETE FROM pegawai WHERE id=$1", [id]);
  res.json({ message: "Pegawai dihapus" });
};
