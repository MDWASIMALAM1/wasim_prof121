import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const API = "http://localhost:5000/api/profile";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const res = await axios.get(API);
    setProfile(res.data);
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSocialChange = (e) => {
    setProfile({
      ...profile,
      socialLinks: {
        ...profile.socialLinks,
        [e.target.name]: e.target.value,
      },
    });
  };

  const saveProfile = async () => {
    await axios.put(API, profile);
    setEditMode(false);
    fetchProfile();
  };

  const endorse = async (skill) => {
    await axios.put(`${API}/endorse/${skill}`);
    fetchProfile();
  };

  const toggleDark = async () => {
    const updated = { ...profile, darkMode: !profile.darkMode };
    await axios.put(API, updated);
    fetchProfile();
  };

  const addSkill = async () => {
    if (!newSkill.trim()) return;
    await axios.post(`${API}/skill`, { name: newSkill });
    setNewSkill("");
    fetchProfile();
  };

  const deleteSkill = async (skill) => {
    await axios.delete(`${API}/skill/${skill}`);
    fetchProfile();
  };

  if (!profile) return <h3 className="text-center mt-5">Loading...</h3>;

  return (
    <div
      className={
        profile.darkMode
          ? "bg-dark text-white min-vh-100"
          : "bg-light min-vh-100"
      }
    >
      <Navbar darkMode={profile.darkMode} toggleDark={toggleDark} />

      <div className="container d-flex justify-content-center">
        <div
          className={
            profile.darkMode
              ? "card bg-secondary text-white shadow-lg p-4 mt-5"
              : "card shadow-lg p-4 mt-5"
          }
          style={{ maxWidth: "650px", width: "100%", borderRadius: "20px" }}
        >
          {/* Profile Header */}
          <div className="text-center">
            <img
              src={profile.profilePicture || "https://i.pravatar.cc/200"}
              alt="Profile"
              className="rounded-circle border border-4 border-primary shadow"
              width="140"
              height="140"
            />

            {editMode ? (
              <>
                <input
                  type="text"
                  name="profilePicture"
                  placeholder="Profile Image URL"
                  value={profile.profilePicture}
                  onChange={handleChange}
                  className="form-control mt-2"
                />
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  className="form-control mt-2"
                />
              </>
            ) : (
              <>
                <h2 className="mt-3 fw-bold">{profile.name}</h2>
                <p className="text-muted">{profile.email}</p>
              </>
            )}
          </div>

          <hr />

          {/* Bio */}
          {editMode ? (
            <textarea
              className="form-control"
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              rows="3"
            />
          ) : (
            <p className="text-center">{profile.bio}</p>
          )}

          {/* Social Links */}
          <div className="mt-3">
            <h6 className="fw-bold">Social Links</h6>

            {editMode ? (
              <>
                <input
                  type="text"
                  name="linkedin"
                  placeholder="LinkedIn URL"
                  value={profile.socialLinks?.linkedin || ""}
                  onChange={handleSocialChange}
                  className="form-control mt-2"
                />
                <input
                  type="text"
                  name="github"
                  placeholder="GitHub URL"
                  value={profile.socialLinks?.github || ""}
                  onChange={handleSocialChange}
                  className="form-control mt-2"
                />
              </>
            ) : (
              <div>
                {profile.socialLinks.linkedin && (
                  <a
                    href={profile.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="me-3"
                  >
                    LinkedIn
                  </a>
                )}
                {profile.socialLinks.github && (
                  <a
                    href={profile.socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Skills */}
          <div className="mt-4">
            <h5 className="fw-bold">Skills</h5>

            {profile.skills.map((skill, index) => (
              <div
                key={index}
                className="d-flex justify-content-between align-items-center mt-3 p-2 rounded"
                style={{
                  backgroundColor: profile.darkMode
                    ? "#495057"
                    : "#f8f9fa",
                }}
              >
                <div>
                  <span className="fw-semibold">{skill.name}</span>
                  <span className="badge bg-primary ms-2">
                    {skill.endorsements}
                  </span>
                </div>

                <div>
                  <button
                    className="btn btn-sm btn-outline-success me-2"
                    onClick={() => endorse(skill.name)}
                  >
                    👍
                  </button>

                  {editMode && (
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => deleteSkill(skill.name)}
                    >
                      ❌
                    </button>
                  )}
                </div>
              </div>
            ))}

            {editMode && (
              <div className="mt-3 d-flex">
                <input
                  type="text"
                  className="form-control"
                  placeholder="New Skill"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                />
                <button
                  className="btn btn-primary ms-2"
                  onClick={addSkill}
                >
                  Add
                </button>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="mt-4 text-end">
            {editMode ? (
              <>
                <button
                  className="btn btn-success px-4"
                  onClick={saveProfile}
                >
                  Save
                </button>
                <button
                  className="btn btn-outline-danger ms-2"
                  onClick={() => setEditMode(false)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                className="btn btn-primary px-4"
                onClick={() => setEditMode(true)}
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
