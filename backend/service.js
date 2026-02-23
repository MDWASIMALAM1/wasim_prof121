const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Profile = require("./models/Profile");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");
    console.log("📂 Database Name:", conn.connection.name);
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

connectDB();


// ===============================
// ROUTES
// ===============================


// 🔹 GET Profile
app.get("/api/profile", async (req, res) => {
  try {
    let profile = await Profile.findOne();

    if (!profile) {
      profile = await Profile.create({
        name: "Wasim Alam",
        bio: "Full Stack Developer",
        email: "",
        profilePicture: "",
        skills: [],
        socialLinks: {
          linkedin: "xml",
          github: ""
        },
        darkMode: false
      });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



// 🔹 UPDATE Profile
app.put("/api/profile", async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      {},
      req.body,
      { new: true, runValidators: true }
    );

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// 🔹 ADD NEW SKILL
app.post("/api/profile/skill", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Skill name required" });
    }

    const profile = await Profile.findOne();

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    // Prevent duplicate skills
    const exists = profile.skills.find(
      s => s.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      return res.status(400).json({ message: "Skill already exists" });
    }

    profile.skills.push({ name });
    await profile.save();

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 DELETE Skill
app.delete("/api/profile/skill/:skill", async (req, res) => {
  try {
    const { skill } = req.params;

    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const originalLength = profile.skills.length;

    profile.skills = profile.skills.filter(
      s => s.name.toLowerCase() !== skill.toLowerCase()
    );

    if (profile.skills.length === originalLength) {
      return res.status(404).json({ message: "Skill not found" });
    }

    await profile.save();

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 ENDORSE Skill
app.put("/api/profile/endorse/:skill", async (req, res) => {
  try {
    const { skill } = req.params;

    const profile = await Profile.findOne();

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const skillObj = profile.skills.find(
      s => s.name.toLowerCase() === skill.toLowerCase()
    );

    if (!skillObj) {
      return res.status(404).json({ message: "Skill not found" });
    }

    skillObj.endorsements += 1;
    await profile.save();

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ===============================
// SERVER
// ===============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
