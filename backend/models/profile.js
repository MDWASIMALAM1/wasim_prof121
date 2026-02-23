const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    name: String,
    bio: String,
    email: String,
    profilePicture: String,
    skills: [
        {
            name: String,
            endorsements: { type: Number, default: 0 }
        }
    ],
    socialLinks: {
        linkedin: String,
        github: String
    },
    darkMode: { type: Boolean, default: false }
});

module.exports = mongoose.model("Profile", profileSchema);
