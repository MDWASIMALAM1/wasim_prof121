const express = require("express");
const router = express.Router();
const Profile = require("../models/profile");


// GET profile
router.get("/", async (req, res) => {
    const profile = await Profile.findOne();
    res.json(profile);
});


// UPDATE profile
router.put("/", async (req, res) => {
    const updated = await Profile.findOneAndUpdate({}, req.body, { new: true });
    res.json(updated);
});


// Endorse Skill
router.put("/endorse/:skill", async (req, res) => {
    const { skill } = req.params;

    const profile = await Profile.findOne();
    const skillObj = profile.skills.find(s => s.name === skill);

    if (skillObj) {
        skillObj.endorsements += 1;
    }

    await profile.save();
    res.json(profile);
});


module.exports = router;
