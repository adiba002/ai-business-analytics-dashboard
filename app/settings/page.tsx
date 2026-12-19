
"use client";

import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Database,
  Bell,
  UserRound,
  Info,
  Save,
  Pencil,
  CheckCircle
} from "lucide-react";

export default function SettingsPage() {
  const [name, setName] = useState("Alex Smith");
  const [email, setEmail] = useState("alex@example.com");
  const [editing, setEditing] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const profile = localStorage.getItem("pulse-profile");
    const notificationSetting = localStorage.getItem("pulse-notifications");

    if (profile) {
      const data = JSON.parse(profile);
      setName(data.name);
      setEmail(data.email);
    }

    if (notificationSetting !== null) {
      setNotifications(notificationSetting === "true");
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem(
      "pulse-profile",
      JSON.stringify({ name, email })
    );
    setEditing(false);
    setSaved(true);
  };

  const handleNotifications = (value: boolean) => {
    setNotifications(value);
    localStorage.setItem("pulse-notifications", String(value));
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">WORKSPACE PREFERENCES</div>
          <h1>Settings</h1>
          <p>Manage your workspace preferences.</p>
        </div>
      </div>

      <section className="panel settings-panel">

        <div className="settings-section">
          <div className="settings-icon">
            <UserRound size={19} />
          </div>

          <div className="settings-content">
            <h3>Profile</h3>

            {editing ? (
              <div className="settings-form">
                <label>Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />

                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />

                <button className="button button-secondary" onClick={handleSave}>
                  <Save size={16} /> Save changes
                </button>
              </div>
            ) : (
              <>
                <p>{name} · Workspace administrator</p>
                <small>{email}</small>

                <button
                  className="button button-secondary settings-action"
                  onClick={() => {
                    setEditing(true);
                    setSaved(false);
                  }}
                >
                  <Pencil size={15} /> Edit profile
                </button>
              </>
            )}

            {saved && (
              <small className="success-message">
                <CheckCircle size={14} /> Profile saved successfully.
              </small>
            )}
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-icon">
            <Database size={19} />
          </div>
          <div>
            <h3>Data source</h3>
            <p>Illustrative sample data stored in the project.</p>
            <small>No live business database is connected.</small>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-icon">
            <ShieldCheck size={19} />
          </div>
          <div>
            <h3>AI security</h3>
            <p>Gemini API key is read by a server-side route.</p>
            <small>Keep .env.local private and out of source control.</small>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-icon">
            <Bell size={19} />
          </div>

          <div className="settings-content">
            <h3>Notifications</h3>
            <p>Manage your notification preference.</p>

            <label className="notification-toggle">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => handleNotifications(e.target.checked)}
              />
              Enable notifications
            </label>

            <small>
              Preference is saved in this browser.
            </small>
          </div>
        </div>

      </section>

      <div className="info-banner">
        <Info size={18} />
        <p>
          This is a learning and assessment demo.
          Authentication, persistent database storage,
          and real account management are not yet implemented.
        </p>
      </div>
    </div>
  );
}
