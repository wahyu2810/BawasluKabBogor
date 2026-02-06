const db = require("../config/db");

exports.getVisitors = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM visitors ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addVisitor = async (req, res) => {
  const { nama, instansi, telepon, keperluan, tujuan } = req.body;

  try {
    const result = await db.query(
      `INSERT INTO visitors 
       (nama, instansi, telepon, keperluan, tujuan)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [nama, instansi, telepon, keperluan, tujuan]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
