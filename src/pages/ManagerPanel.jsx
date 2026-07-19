import { useState, useEffect } from "react";
import { getManagedUsers, addStaffUser, updateUserStatus, deleteUser } from "../lib/db";

const statusStyles = {
  active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  suspended: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  banned: "bg-red-500/10 text-red-400 border-red-500/30",
};

export default function ManagerPanel() {
  const [staff, setStaff] = useState([]);
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");

  function refresh() {
    setStaff(getManagedUsers());
  }

  useEffect(() => {
    refresh();
  }, []);

  function handleCreateStaff(e) {
    e.preventDefault();
    setError("");

    if (!newUsername.trim() || !newPassword.trim()) {
      setError("Username and password are both required.");
      return;
    }

    addStaffUser(newUsername.trim(), newPassword.trim());
    setNewUsername("");
    setNewPassword("");
    refresh();
  }

  function handleStatusChange(id, status) {
    updateUserStatus(id, status);
    refresh();
  }

  function handleRemove(id, username) {
    if (confirm(`Permanently remove staff account "${username}"? This can't be undone.`)) {
      deleteUser(id);
      refresh();
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="font-display text-2xl font-bold mb-1">Manager Dashboard</h1>
      <p className="text-white/50 mb-8">Manage staff accounts and access.</p>

      <form
        onSubmit={handleCreateStaff}
        className="bg-panel border border-white/10 rounded-2xl p-6 mb-8 flex flex-wrap items-end gap-4"
      >
        <div className="flex-1 min-w-[160px]">
          <label className="block text-sm text-white/60 mb-1">New staff username</label>
          <input
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
            className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
          />
        </div>
        <div className="flex-1 min-w-[160px]">
          <label className="block text-sm text-white/60 mb-1">Temporary password</label>
          <input
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
          />
        </div>
        <button
          type="submit"
          className="bg-accent text-void font-semibold px-5 py-2 rounded-lg hover:opacity-90"
        >
          Create Staff Account
        </button>
      </form>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-3 py-2 mb-6">
          {error}
        </div>
      )}

      <h2 className="font-display text-lg font-bold mb-4">Staff Accounts ({staff.length})</h2>

      {staff.length === 0 ? (
        <p className="text-white/40">No staff accounts yet.</p>
      ) : (
        <div className="space-y-3">
          {staff.map((u) => (
            <div
              key={u.id}
              className="bg-panel border border-white/10 rounded-xl p-4 flex flex-wrap items-center gap-4"
            >
              <div className="flex-1 min-w-[120px]">
                <p className="font-semibold">{u.username}</p>
                <span className={`inline-block text-xs px-2 py-0.5 rounded-full border mt-1 capitalize ${statusStyles[u.status]}`}>
                  {u.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {u.status !== "active" && (
                  <button
                    onClick={() => handleStatusChange(u.id, "active")}
                    className="text-sm bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg"
                  >
                    Reactivate
                  </button>
                )}
                {u.status !== "suspended" && (
                  <button
                    onClick={() => handleStatusChange(u.id, "suspended")}
                    className="text-sm bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 px-3 py-1.5 rounded-lg"
                  >
                    Suspend
                  </button>
                )}
                {u.status !== "banned" && (
                  <button
                    onClick={() => handleStatusChange(u.id, "banned")}
                    className="text-sm bg-red-500/10 text-red-400 hover:bg-red-500/20 px-3 py-1.5 rounded-lg"
                  >
                    Ban
                  </button>
                )}
                <button
                  onClick={() => handleRemove(u.id, u.username)}
                  className="text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}