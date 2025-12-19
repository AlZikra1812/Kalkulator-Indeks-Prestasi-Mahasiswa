const express = require("express");
const router = express.Router();
const controller = require("../controllers/productController");

router.get("/", controller.home);
router.get("/form", controller.form);
router.post("/form", controller.submit);
router.get("/result", controller.result);

module.exports = router;
