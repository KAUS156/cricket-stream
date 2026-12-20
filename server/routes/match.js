const express = require("express");
const Match = require("../models/Match");
const { ensureAuth } = require("../middleware/auth");
const router = express.Router();
router.get("/", ensureAuth, async (req, res) => {
  res.json(await Match.find().sort({ matchTime: 1 }));
});
router.get("/:id", ensureAuth, async (req, res) => {
  res.json(await Match.findById(req.params.id));
});
module.exports = router;
