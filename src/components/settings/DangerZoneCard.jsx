"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui";
import { useAuth } from "@/contexts/AuthContext";
import { deleteCurrentUserAccount } from "@/lib/api";

export default function DangerZoneCard() {
  const {
    user,
    reauthenticateWithPassword,
    reauthenticateWithProvider,
    getIdToken,
    deleteFirebaseAccount,
    logout,
  } = useAuth();
  const router = useRouter();

  const [modalOpen, setModalOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [password, setPassword] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const providerIds = user?.providerData?.map((p) => p.providerId) || [];
  const hasPasswordProvider = providerIds.includes("password");
  const oauthProvider = providerIds.find(
    (p) => p === "google.com" || p === "github.com"
  );

  const openModal = () => {
    setConfirmText("");
    setPassword("");
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (deleting) return;
    setModalOpen(false);
    setError("");
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setError("");

    if (confirmText.trim() !== "DELETE") {
      setError('Please type "DELETE" to confirm permanent account deletion.');
      return;
    }

    if (hasPasswordProvider && !password) {
      setError("Please enter your current password to verify your identity.");
      return;
    }

    setDeleting(true);
    try {
      // 1. Enforce recent re-authentication before destructive deletion
      if (hasPasswordProvider) {
        await reauthenticateWithPassword(password);
      } else if (oauthProvider) {
        await reauthenticateWithProvider(oauthProvider);
      }

      // 2. Force-refresh token so `auth_time` is within the server's recent window
      const freshToken = await getIdToken(true);
      if (!freshToken) {
        throw new Error("Unable to verify your session. Please sign in again.");
      }

      // 3. Delete MongoDB data on backend (and Firebase via Admin if available)
      const res = await deleteCurrentUserAccount(freshToken);

      // 4. Delete Firebase Auth user on client if Admin SDK didn't already delete it
      if (!res?.firebaseDeleted) {
        await deleteFirebaseAccount();
      }

      // 5. Sign out local Firebase session and redirect
      await logout().catch(() => {});
      setModalOpen(false);
      router.replace("/");
    } catch (err) {
      if (err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        setError("Incorrect password. Please try again.");
      } else if (
        err.code === "auth/popup-closed-by-user" ||
        err.code === "auth/cancelled-popup-request"
      ) {
        setError("Re-authentication popup was closed. Please try again.");
      } else if (err.code === "auth/requires-recent-login") {
        setError("Please sign in again and retry account deletion.");
      } else {
        setError(err.message || "Failed to delete account. Please try again.");
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <section className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold text-red-600">
            Danger Zone
          </h2>

          <p className="mt-1 text-sm text-neutral-500">
            Permanently delete your BuildStack account and all associated data.
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-xl border border-red-100 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-center gap-3">
            <Trash2 className="h-5 w-5 shrink-0 text-red-500" />

            <div>
              <p className="text-sm font-medium text-neutral-900">
                Delete Account
              </p>

              <p className="text-sm text-neutral-500">
                This action cannot be undone.
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={openModal}
            className="shrink-0 border-red-200 text-red-600 hover:bg-red-100"
          >
            Delete Account
          </Button>
        </div>
      </section>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-account-title"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="delete-account-title"
                    className="text-lg font-bold text-neutral-900"
                  >
                    Delete Account Permanently
                  </h3>
                  <p className="text-xs text-neutral-500">
                    This will erase all your data immediately.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={deleting}
                aria-label="Close confirmation dialog"
                className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-xs leading-5 text-neutral-600 sm:text-sm">
              Your BuildStack profile, enrolled roadmaps, saved bookmarks, personal notes, notifications, and quiz/practice history will be permanently deleted along with your authentication account.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleDeleteAccount} className="mt-5 space-y-4">
              {hasPasswordProvider && (
                <div>
                  <label
                    htmlFor="delete-current-password"
                    className="block text-xs font-semibold text-neutral-800"
                  >
                    Current Password
                  </label>
                  <input
                    id="delete-current-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    disabled={deleting}
                    required
                    className="mt-1.5 h-10 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-400"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="delete-confirm-input"
                  className="block text-xs font-semibold text-neutral-800"
                >
                  Type <span className="font-mono font-bold text-red-600">DELETE</span> to confirm
                </label>
                <input
                  id="delete-confirm-input"
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="DELETE"
                  disabled={deleting}
                  autoComplete="off"
                  className="mt-1.5 h-10 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-400"
                />
              </div>

              {!hasPasswordProvider && oauthProvider && (
                <p className="text-[11px] text-neutral-500">
                  You will be prompted to re-authenticate with your sign-in provider to confirm deletion.
                </p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={deleting}
                  className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={deleting || confirmText.trim() !== "DELETE"}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                >
                  {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {deleting ? "Deleting..." : "Confirm Delete"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
