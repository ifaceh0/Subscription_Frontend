import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Plus,
  RefreshCw,
  Pencil,
  X,
  Trash2,
  KeyRound,
  Eye,
  EyeOff,
  UserCheck,
  UserX,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { apiFetch } from "../dashboard/api";
import { useAdminLayout } from "../dashboard/AdminLayout";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export default function AdminManagement() {
  const navigate = useNavigate();
  const { setPageTitle } = useAdminLayout();

  useEffect(() => {
    setPageTitle("Admin Management");
    return () => setPageTitle(null);
  }, [setPageTitle]);

  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Create admin states
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Edit admin states
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [editEmail, setEditEmail] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [actionError, setActionError] = useState("");

  // Delete admin state
  const [deletingId, setDeletingId] = useState(null);

  // Change password states
  const [passwordAdmin, setPasswordAdmin] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] =
    useState(false);

  // Get current admin ID from JWT
  const getCurrentAdminId = () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) return null;

      const payload = token.split(".")[1];

      if (!payload) return null;

      const base64 = payload
        .replace(/-/g, "+")
        .replace(/_/g, "/");

      const claims = JSON.parse(atob(base64));

      return claims.adminId ?? null;
    } catch (error) {
      console.error("Unable to read admin token:", error);
      return null;
    }
  };

  // Load administrators
  const loadAdmins = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiFetch(
        `${API_BASE}/api/admin/management/users`
      );

      if (!response.ok) {
        throw new Error(`Failed to load administrators (${response.status})`);
      }

      const data = await response.json();
      setAdmins(data);
    } catch (err) {
      setError(err.message || "Unable to load administrators");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  // Create administrator
  const handleCreateAdmin = async (e) => {
    e.preventDefault();

    setFormError("");
    setSuccessMessage("");

    if (!email.trim() || !password || !confirmPassword) {
      setFormError("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setFormError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setFormError("Password and confirm password do not match.");
      return;
    }

    try {
      setCreating(true);

      const response = await apiFetch(
        `${API_BASE}/api/admin/management/users`,
        {
          method: "POST",
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const responseText = await response.text();

      let result = {};
      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = {};
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error ||
          responseText ||
          `Failed to create administrator (${response.status})`
        );
      }

      setSuccessMessage("Administrator created successfully!");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setShowCreateForm(false);

      await loadAdmins();
    } catch (err) {
      setFormError(err.message || "Unable to create administrator.");
    } finally {
      setCreating(false);
    }
  };

  // Update administrator email
  const handleUpdateEmail = async (e) => {
    e.preventDefault();

    if (!editingAdmin || !editEmail.trim()) {
      setActionError("Please enter an email address.");
      return;
    }

    try {
      setUpdatingId(editingAdmin.id);
      setActionError("");
      setSuccessMessage("");

      const response = await apiFetch(
        `${API_BASE}/api/admin/management/users/${editingAdmin.id}`,
        {
          method: "PUT",
          body: JSON.stringify({
            email: editEmail.trim(),
          }),
        }
      );

      const responseText = await response.text();

      let result = {};
      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = {};
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error ||
          responseText ||
          `Failed to update administrator (${response.status})`
        );
      }

      setEditingAdmin(null);
      setEditEmail("");
      setSuccessMessage("Administrator email updated successfully!");

      await loadAdmins();
    } catch (err) {
      setActionError(err.message || "Unable to update administrator.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Activate / deactivate administrator
  const handleToggleStatus = async (admin) => {
    const newStatus = !admin.active;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        newStatus ? "activate" : "deactivate"
      } ${admin.email}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(admin.id);
      setActionError("");
      setSuccessMessage("");

      const response = await apiFetch(
        `${API_BASE}/api/admin/management/users/${admin.id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({
            active: newStatus,
          }),
        }
      );

      const responseText = await response.text();

      let result = {};
      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = {};
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error ||
          responseText ||
          `Failed to update status (${response.status})`
        );
      }

      setSuccessMessage(
        `Administrator ${newStatus ? "activated" : "deactivated"} successfully!`
      );

      await loadAdmins();
    } catch (err) {
      setActionError(
        err.message || "Unable to update administrator status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Cancel password change
  const cancelPasswordChange = () => {
    setPasswordAdmin(null);
    setNewPassword("");
    setConfirmNewPassword("");
    setPasswordError("");
    setShowNewPassword(false);
    setShowConfirmNewPassword(false);
  };

  // Delete administrator
  const handleDeleteAdmin = async (admin) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete the administrator account "${admin.email}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(admin.id);
      setActionError("");
      setSuccessMessage("");

      const response = await apiFetch(
        `${API_BASE}/api/admin/management/users/${admin.id}`,
        {
          method: "DELETE",
        }
      );

      const responseText = await response.text();

      let result = {};
      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = {};
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error ||
          responseText ||
          `Failed to delete administrator (${response.status})`
        );
      }

      if (editingAdmin?.id === admin.id) {
        setEditingAdmin(null);
        setEditEmail("");
      }

      if (passwordAdmin?.id === admin.id) {
        cancelPasswordChange();
      }

      setSuccessMessage(
        `Administrator ${admin.email} deleted successfully!`
      );

      await loadAdmins();
    } catch (err) {
      setActionError(
        err.message || "Unable to delete administrator."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Open password form
  const openPasswordForm = (admin) => {
    setPasswordAdmin(admin);
    setNewPassword("");
    setConfirmNewPassword("");
    setPasswordError("");
    setShowNewPassword(false);
    setShowConfirmNewPassword(false);
    setEditingAdmin(null);
    setEditEmail("");
    setShowCreateForm(false);
    setActionError("");
    setSuccessMessage("");
  };

  // Change administrator password
  const handleChangePassword = async (e) => {
    e.preventDefault();

    setPasswordError("");
    setSuccessMessage("");

    if (!passwordAdmin) return;

    if (!newPassword || !confirmNewPassword) {
      setPasswordError("Please fill in both password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    try {
      setChangingPassword(true);

      const response = await apiFetch(
        `${API_BASE}/api/admin/management/users/${passwordAdmin.id}/password`,
        {
          method: "PUT",
          body: JSON.stringify({
            password: newPassword,
          }),
        }
      );

      const responseText = await response.text();

      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = {};
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error ||
          responseText ||
          `Failed to change password (${response.status})`
        );
      }

      // Determine whether the current admin changed their own password
      const currentAdminId = getCurrentAdminId();

      const isChangingOwnPassword =
        currentAdminId !== null &&
        Number(currentAdminId) === Number(passwordAdmin.id);

      const changedEmail = passwordAdmin.email;

      cancelPasswordChange();

      // Automatically log out if the admin changed their own password
      if (isChangingOwnPassword) {
        localStorage.removeItem("token");
        localStorage.removeItem("CompanyEmail");

        navigate("/login-admin", { replace: true });

        return;
      }

      // Keep current admin logged in when changing another admin's password
      setSuccessMessage(
        `Password for ${changedEmail} changed successfully. They must log in again with the new password.`
      );

      await loadAdmins();
    } catch (err) {
      setPasswordError(
        err.message || "Unable to change administrator password."
      );
    } finally {
      setChangingPassword(false);
    }
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingAdmin(null);
    setEditEmail("");
    setActionError("");
  };

  const actionsDisabled =
    updatingId !== null ||
    deletingId !== null ||
    changingPassword;

  const activeCount = admins.filter((a) => a.active).length;
  const inactiveCount = admins.length - activeCount;

  return (
    <div className="space-y-6">
      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Total Administrators
            </p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {admins.length}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Users size={20} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Active Accounts</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {activeCount}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <UserCheck size={20} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Inactive Accounts
            </p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {inactiveCount}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
            <UserX size={20} />
          </div>
        </div>
      </div>

      {/* Feedback Banners */}
      {successMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            className="text-emerald-600 hover:text-emerald-900 p-1 rounded-lg cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {actionError && !editingAdmin && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle size={18} className="text-rose-600 shrink-0" />
            <span>{actionError}</span>
          </div>
          <button
            type="button"
            onClick={() => setActionError("")}
            className="text-rose-600 hover:text-rose-900 p-1 rounded-lg cursor-pointer"
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Create Admin Form */}
      {showCreateForm && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Create New Administrator
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Provision a new admin account with full console permissions
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false);
                setFormError("");
              }}
              disabled={creating}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
              aria-label="Close create form"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleCreateAdmin} className="p-5 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  required
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  minLength={8}
                  required
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  required
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition"
                />
              </div>
            </div>

            {formError && (
              <p className="text-xs sm:text-sm text-rose-600 font-medium">
                {formError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false);
                  setFormError("");
                }}
                disabled={creating}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={creating}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 text-white text-xs sm:text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors cursor-pointer"
              >
                {creating && <Loader2 size={15} className="animate-spin" />}
                {creating ? "Creating..." : "Create Administrator"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Admin Form */}
      {editingAdmin && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Edit Administrator
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Updating account #{editingAdmin.id}
              </p>
            </div>

            <button
              type="button"
              onClick={cancelEdit}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
              aria-label="Close edit form"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleUpdateEmail} className="p-5 sm:p-6 space-y-4">
            <div className="max-w-md">
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Email Address
              </label>

              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                required
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition"
              />
            </div>

            {actionError && (
              <p className="text-xs sm:text-sm text-rose-600 font-medium">
                {actionError}
              </p>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={cancelEdit}
                disabled={updatingId !== null}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={updatingId !== null}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 text-white text-xs sm:text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors cursor-pointer"
              >
                {updatingId !== null && (
                  <Loader2 size={15} className="animate-spin" />
                )}
                {updatingId !== null ? "Updating..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Change Password Form */}
      {passwordAdmin && (
        <div className="bg-white border border-indigo-200 rounded-xl shadow-2xs overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-indigo-100 bg-indigo-50/40 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Change Administrator Password
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Account: <span className="font-medium">{passwordAdmin.email}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={cancelPasswordChange}
              disabled={changingPassword}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 disabled:opacity-50 transition-colors cursor-pointer"
              aria-label="Close password form"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleChangePassword} className="p-5 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  New Password
                </label>

                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    minLength={8}
                    required
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 pr-10 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label={showNewPassword ? "Hide password" : "Show password"}
                  >
                    {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Confirm New Password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmNewPassword ? "text" : "password"}
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    required
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2 pr-10 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 transition"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmNewPassword(!showConfirmNewPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label={
                      showConfirmNewPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showConfirmNewPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {passwordError && (
              <p className="text-xs sm:text-sm text-rose-600 font-medium">
                {passwordError}
              </p>
            )}

            <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-800">
              Changing this password will invalidate all existing login
              sessions for this administrator. They must log in again.
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={cancelPasswordChange}
                disabled={changingPassword}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={changingPassword}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 text-white text-xs sm:text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors cursor-pointer"
              >
                {changingPassword ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <KeyRound size={15} />
                )}
                {changingPassword ? "Changing Password..." : "Change Password"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Administrator Accounts Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              Administrator Accounts
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage administrator credentials, roles, and account status
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadAdmins}
              disabled={loading || actionsDisabled}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw
                size={15}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => {
                setShowCreateForm(!showCreateForm);
                setFormError("");
                setActionError("");
                setSuccessMessage("");
                setEditingAdmin(null);
                cancelPasswordChange();
              }}
              disabled={actionsDisabled}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs sm:text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-2xs cursor-pointer"
            >
              <Plus size={15} />
              Add Administrator
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500">
            <Loader2 className="w-7 h-7 animate-spin text-indigo-600 mx-auto mb-2.5" />
            <p className="text-sm font-medium">Loading administrators...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center space-y-3">
            <p className="text-sm text-rose-600 font-medium">{error}</p>
            <button
              type="button"
              onClick={loadAdmins}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-indigo-600 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw size={14} />
              Try again
            </button>
          </div>
        ) : admins.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <p className="text-sm font-medium text-slate-700">
              No administrator accounts found.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50/90 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">ID</th>
                  <th className="px-5 py-3.5">Email</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {admins.map((admin) => (
                  <tr
                    key={admin.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500 tabular-nums">
                      #{admin.id}
                    </td>

                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      {admin.email}
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80">
                        {admin.role}
                      </span>
                    </td>

                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          admin.active
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                            : "bg-rose-50 text-rose-700 border-rose-200/70"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            admin.active ? "bg-emerald-500" : "bg-rose-500"
                          }`}
                        />
                        {admin.active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2 min-w-max">
                        {/* Edit */}
                        <button
                          type="button"
                          disabled={actionsDisabled}
                          onClick={() => {
                            setEditingAdmin(admin);
                            setEditEmail(admin.email);
                            setActionError("");
                            setShowCreateForm(false);
                            cancelPasswordChange();
                            setSuccessMessage("");
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 transition-colors cursor-pointer"
                        >
                          <Pencil size={13} />
                          Edit
                        </button>

                        {/* Change Password */}
                        <button
                          type="button"
                          disabled={actionsDisabled || !admin.active}
                          onClick={() => openPasswordForm(admin)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-indigo-700 bg-indigo-50/70 border border-indigo-200/80 hover:bg-indigo-100 disabled:opacity-50 transition-colors cursor-pointer"
                        >
                          <KeyRound size={13} />
                          Password
                        </button>

                        {/* Activate / Deactivate */}
                        <button
                          type="button"
                          disabled={actionsDisabled}
                          onClick={() => handleToggleStatus(admin)}
                          className={`inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-medium border disabled:opacity-50 transition-colors cursor-pointer ${
                            admin.active
                              ? "text-amber-700 bg-amber-50/70 border-amber-200/80 hover:bg-amber-100"
                              : "text-emerald-700 bg-emerald-50/70 border-emerald-200/80 hover:bg-emerald-100"
                          }`}
                        >
                          {updatingId === admin.id
                            ? "Updating..."
                            : admin.active
                            ? "Deactivate"
                            : "Activate"}
                        </button>

                        {/* Delete */}
                        <button
                          type="button"
                          disabled={actionsDisabled}
                          onClick={() => handleDeleteAdmin(admin)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-rose-700 bg-rose-50/70 border border-rose-200/80 hover:bg-rose-100 disabled:opacity-50 transition-colors cursor-pointer"
                        >
                          <Trash2 size={13} />
                          {deletingId === admin.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}