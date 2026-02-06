const express = require("express");
const cors = require("cors");
require("dotenv").config();

const visitorRoutes = require("./routes/visitorRoutes");
const instansiRoutes = require("./routes/instansiRoutes");
const pegawaiRoutes = require("./routes/pegawaiRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/api/visitors", visitorRoutes);
app.use("/api/instansi", instansiRoutes);
app.use("/api/pegawai", pegawaiRoutes);
app.use("/api/auth", authRoutes);
const testRoutes = require("./routes/testRoutes");
app.use("/api/test", testRoutes);

app.get("/", (req, res) => {
  res.send("Visitor API running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
