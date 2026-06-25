const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb+srv://<username>:<password>@cluster0.mongodb.net/votingDB?retryWrites=true&w=majority",
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ MongoDB connection error:", err));


// ✅ Vote Schema
const voteSchema = new mongoose.Schema({
  username: String,
  nominee: String,
  timestamp: { type: Date, default: Date.now },
});

const Vote = mongoose.model("Vote", voteSchema);

// ✅ Routes
app.post("/vote", async (req, res) => {
  try {
    const vote = new Vote(req.body);
    await vote.save();
    res.status(201).json(vote);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/results", async (req, res) => {
  try {
    const votes = await Vote.find();
    res.json(votes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));

app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});
