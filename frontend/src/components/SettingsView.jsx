import React, { useEffect, useState } from "react";

export default function SettingsView({
  profile,
  settings,
  onSaveProfile,
  onUpdateSettings,
  onResetData,
}) {
  const [name, setName] = useState(profile.name);
  const [major, setMajor] = useState(profile.major);
  const [bio, setBio] = useState(profile.bio);

  useEffect(() => {
    setName(profile.name);
    setMajor(profile.major);
    setBio(profile.bio);
  }, [profile]);

  const initial = (profile.name.trim()[0] || "S").toUpperCase();

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    onSaveProfile({
      name: name.trim() || "Student",
      major: major.trim() || "Learner",
      bio: bio.trim(),
    });
  };

  return (
    <section className="page-section">
      <div className="settings-grid">
        <div className="card profile-card">
          <div className="profile-avatar-lg">{initial}</div>
          <h3>{profile.name}</h3>
          <p className="muted">{profile.major}</p>
          <p className="profile-bio">{profile.bio}</p>
        </div>

        <div className="card">
          <h3>Edit Profile Details</h3>
          <form className="settings-form" onSubmit={handleProfileSubmit}>
            <label>
              Full Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label>
              Course / Major
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                required
              />
            </label>
            <label>
              Short Bio / Goal
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </label>
            <button type="submit" className="btn btn-primary">
              Save Profile
            </button>
          </form>
        </div>
      </div>

      <div className="card">
        <h3>Theme &amp; Notification Settings</h3>
        <div className="settings-options">
          <div className="setting-row">
            <div>
              <strong>Pastel Theme Palette</strong>
              <p className="muted">Choose your favorite soft aesthetic</p>
            </div>
            <select
              className="compact-select"
              aria-label="Theme Palette"
              value={settings.theme}
              onChange={(e) => onUpdateSettings({ theme: e.target.value })}
            >
              <option value="lavender">Lavender &amp; Baby Pink</option>
              <option value="sky">Sky Blue &amp; Lilac</option>
              <option value="rose">Blush Rose &amp; Cream</option>
            </select>
          </div>

          <div className="setting-row">
            <div>
              <strong>Daily Study Reminders</strong>
              <p className="muted">Show gentle reminder alerts on the dashboard</p>
            </div>
            <input
              type="checkbox"
              className="toggle-switch"
              checked={settings.reminders}
              onChange={(e) => onUpdateSettings({ reminders: e.target.checked })}
            />
          </div>

          <div className="setting-row">
            <div>
              <strong>Motivational Quotes</strong>
              <p className="muted">Display a daily inspiring quote on Dashboard</p>
            </div>
            <input
              type="checkbox"
              className="toggle-switch"
              checked={settings.quotes}
              onChange={(e) => onUpdateSettings({ quotes: e.target.checked })}
            />
          </div>

          <div className="setting-row">
            <div>
              <strong>Reset Sample Data</strong>
              <p className="muted">Restore default sample tasks, notes, and habits</p>
            </div>
            <button type="button" className="btn btn-soft" onClick={onResetData}>
              Reset Data
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
