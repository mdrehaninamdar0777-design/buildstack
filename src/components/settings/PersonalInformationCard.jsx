"use client";

import { useState } from "react";
import { User, Mail, Loader2, CheckCircle2 } from "lucide-react";

import { Button, Input } from "@/components/ui";
import { useUserProfile } from "@/hooks/useUserProfile";
import { updateUserProfile } from "@/lib/api";

export default function PersonalInformationCard() {
  const { displayName, email, dbProfile, refreshProfile } = useUserProfile();

  const [nameInput, setNameInput] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const resolvedName =
    nameInput !== null ? nameInput : dbProfile?.name || displayName || "";
  const resolvedEmail = email || dbProfile?.email || "";

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmed = resolvedName.trim();
    if (!trimmed) {
      setError("Full name is required.");
      return;
    }
    if (trimmed.length > 128) {
      setError("Full name must be 128 characters or fewer.");
      return;
    }

    setSaving(true);
    try {
      await updateUserProfile({ name: trimmed });
      await refreshProfile();
      setNameInput(null);
      setSuccess("Changes saved successfully.");
    } catch (err) {
      setError(
        err.isNetworkError
          ? "Unable to reach the backend server."
          : err.message || "Failed to save changes."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100">
          <User className="h-5 w-5 text-neutral-700" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-neutral-900">
            Personal Information
          </h2>

          <p className="text-sm text-neutral-500">
            Update your personal account information.
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <label
            htmlFor="settings-full-name"
            className="mb-2 block text-sm font-medium text-neutral-700"
          >
            Full Name
          </label>

          <div className="relative">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />

            <Input
              id="settings-full-name"
              value={resolvedName}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (error) setError("");
                if (success) setSuccess("");
              }}
              maxLength={128}
              disabled={saving}
              className="pl-10"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="settings-email"
            className="mb-2 block text-sm font-medium text-neutral-700"
          >
            Email Address
          </label>

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />

            <Input
              id="settings-email"
              type="email"
              value={resolvedEmail}
              readOnly
              disabled
              className="cursor-not-allowed bg-neutral-50 pl-10 text-neutral-500"
            />
          </div>
          <p className="mt-1.5 text-xs text-neutral-400">
            Email is managed by your sign-in provider.
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Button type="submit" disabled={saving}>
          {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
