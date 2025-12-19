class ProductController {
  static home(req, res) {
    res.render("home");
  }

  static form(req, res) {
    res.render("form");
  }

  static submit(req, res) {
    const { nama, nilai } = req.body;

    let hasil = "";

    if (nilai >= 700) {
      hasil = `🎉 Selamat ${nama}! Anda LULUS seleksi.`;
    } else {
      hasil = `😢 Mohon maaf ${nama}, Anda BELUM lulus.`;
    }

    // ⬇️ KIRIM VARIABEL "hasil" KE EJS
    res.render("result", { hasil });
  }

  static result(req, res) {
    res.render("result", { hasil: "Silakan isi form terlebih dahulu." });
  }
}

module.exports = ProductController;
