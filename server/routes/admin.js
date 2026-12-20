const express = require("express");
const Match = require("../models/Match");
const { ensureAdmin } = require("../middleware/auth");
const router = express.Router();
router.post("/", ensureAdmin, async (req, res) => res.json(await Match.create(req.body)));
router.put("/:id", ensureAdmin, async (req, res) => res.json(await Match.findByIdAndUpdate(req.params.id, req.body, { new: true })));
router.delete("/:id", ensureAdmin, async (req, res) => { await Match.findByIdAndDelete(req.params.id); res.json({ success: true }); });
module.exports = router;
