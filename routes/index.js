const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("home");
});

router.get("/input", (req, res) => {
  res.render("input");
});

router.post("/result", (req, res) => {
  res.render("result", { data: req.body });
});

module.exports = router;
