const express = require("express");
const router = express.Router();
const visitorController = require("../controllers/visitorController");

router.get("/", visitorController.getVisitors);
router.post("/", visitorController.addVisitor);

module.exports = router;
