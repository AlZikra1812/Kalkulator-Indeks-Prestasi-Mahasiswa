const express = require("express");
const router = express.Router();
const controller = require("../controllers/productController");

router.get("/", (req, res) => res.render("home"));
router.get("/form", controller.showForm);
router.post("/form", controller.saveProduct);
router.get("/result", controller.showResult);

module.exports = router;
