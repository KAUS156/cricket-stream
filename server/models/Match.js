const mongoose = require("mongoose");
const matchSchema = new mongoose.Schema({
  title: { type: String, required: true },
  teamA: String, teamB: String,
  matchTime: { type: Date, required: true },
  videoLink: { type: String, required: true },
  thumbnail: String,
  isLive: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model("Match", matchSchema);
