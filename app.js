const express = require("express");
const path = require("path");

const app = express();
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ================= DATA HISTORY ================= */
let historyData = [];

/* ================= HOME ================= */
app.get("/", (req, res) => {
  res.render("home");
});

/* ================= INPUT ================= */
app.get("/input", (req, res) => {
  res.render("input");
});

/* ================= RESULT ================= */
app.post("/result", (req, res) => {
  const data = JSON.parse(req.body.payload);

  // simpan ke history
  historyData.push({
    tanggal: new Date().toLocaleString("id-ID"),
    nama: data.nama,
    nim: data.nim,
    semester: data.semester,
    ipk: data.ipk
  });

  res.render("result", { data });
});

/* ================= HISTORY ================= */
app.get("/history", (req, res) => {
  res.render("history", {
    history: historyData
  });
});

/* ================= KETERANGAN ================= */
app.get("/keterangan", (req, res) => {
  res.render("keterangan");
});

/* ================= SERVER ================= */
app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});
