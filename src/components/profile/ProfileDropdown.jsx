"use client";

import { useState } from "react";
import {
  LogOut,
  Settings,
  LockKeyhole,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProfile } from "@/hooks/useUserProfile";

export default function ProfileDropdown({ onClose }) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const {
    displayName: profileDisplayName,
    photoURL,
    initials,
    email,
  } = useUserProfile();
  const [avatarError, setAvatarError] = useState(false);

  const handleLogout = async () => {
    onClose?.();
    try {
      await logout();
      router.push("/");
    } catch (err) {
      console.error("[ProfileDropdown] Logout error:", err);
      router.push("/");
    }
  };

  const displayName =
    profileDisplayName || user?.displayName || user?.email?.split("@")[0] || "User";
  const userInitial = initials || (displayName?.[0] || "U").toUpperCase();
  const userEmail = email || user?.email || "";
  const avatarSrc = !avatarError && (photoURL || user?.photoURL);

  return (
    <div className="absolute right-0 top-14 z-50 w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-lg">
      {/* User */}
      <div className="flex items-center gap-3 border-b border-neutral-200 p-5">
        {avatarSrc ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={avatarSrc}
            alt={displayName}
            referrerPolicy="no-referrer"
            onError={() => setAvatarError(true)}
            className="h-11 w-11 rounded-full object-cover shadow-xs"
          />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 font-semibold text-neutral-900">
            {userInitial}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-neutral-900">
            {displayName}
          </p>

          <p className="truncate text-sm text-neutral-500">
            {userEmail}
          </p>
        </div>
      </div>

      {/* Menu */}
      <div className="p-2">
        <Link
          href="/profile"
          onClick={onClose}
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-neutral-700 hover:bg-neutral-50"
        >
          <UserRound className="h-4 w-4" />
          View Profile
        </Link>

        <Link
          href="/settings"
          onClick={onClose}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm text-neutral-700 hover:bg-neutral-50"
        >
          <Settings className="h-4 w-4" />
          Account Settings
        </Link>

        <Link
          href="/change-password"
          onClick={onClose}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm text-neutral-700 hover:bg-neutral-50"
        >
          <LockKeyhole className="h-4 w-4" />
          Change Password
        </Link>
      </div>

      <div className="border-t border-neutral-200 p-2">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );
}