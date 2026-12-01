"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "@/contexts/AuthContext";
import { auth } from "@/lib/firebase";
import { getCurrentUserProfile } from "@/lib/api";

const UserProfileContext = createContext(null);

export function UserProfileProvider({ children }) {
  const { user, loading } = useAuth();
  const [dbProfileState, setDbProfileState] = useState(null);
  const [dbLoading, setDbLoading] = useState(false);

  const refreshProfile = useCallback(async () => {
    const currentUser = auth.currentUser || user;
    if (!currentUser) return null;

    setDbLoading(true);
    try {
      const result = await getCurrentUserProfile();
      if (result?.success && result.user) {
        setDbProfileState({ uid: currentUser.uid, data: result.user });
        return result.user;
      }
      return null;
    } catch (err) {
      console.warn("[UserProfileContext] Could not fetch DB profile:", err?.message);
      return null;
    } finally {
      setDbLoading(false);
    }
  }, [user]);

  useEffect(() => {
    let isCancelled = false;
    if (!loading && user) {
      getCurrentUserProfile()
        .then((result) => {
          if (!isCancelled && result?.success && result.user) {
            setDbProfileState({ uid: user.uid, data: result.user });
          }
        })
        .catch((err) => {
          if (!isCancelled) {
            console.warn("[UserProfileContext] Could not fetch DB profile:", err?.message);
          }
        });
    }

    return () => {
      isCancelled = true;
    };
  }, [user, loading]);

  const value = useMemo(() => {
    const activeDbProfile =
      user && dbProfileState?.uid === user.uid ? dbProfileState.data : null;

    const displayName =
      (activeDbProfile?.name && activeDbProfile.name.trim()) ||
      user?.displayName ||
      user?.email?.split("@")[0] ||
      "Developer";

    const firstName = displayName.split(" ")[0];
    const email = user?.email || "";

    const dbAvatar = activeDbProfile?.avatar;
    const isDbAvatarUrl =
      typeof dbAvatar === "string" &&
      (dbAvatar.startsWith("http://") ||
        dbAvatar.startsWith("https://") ||
        dbAvatar.startsWith("data:image/") ||
        dbAvatar.startsWith("/"));

    const photoURL = user?.photoURL || (isDbAvatarUrl ? dbAvatar : null);

    const nameParts = displayName.trim().split(/\s+/);
    const initials =
      nameParts
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || "")
        .join("") ||
      (typeof dbAvatar === "string" && dbAvatar.length <= 3
        ? dbAvatar.toUpperCase()
        : "");

    const hour = new Date().getHours();
    const timeGreeting =
      hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";
    const greeting = `${timeGreeting}, ${firstName}!`;

    return {
      user,
      loading,
      displayName,
      firstName,
      email,
      photoURL,
      initials,
      greeting,
      dbProfile: activeDbProfile,
      dbLoading,
      refreshProfile,
    };
  }, [user, loading, dbProfileState, dbLoading, refreshProfile]);

  return (
    <UserProfileContext.Provider value={value}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfileContext() {
  const ctx = useContext(UserProfileContext);
  if (ctx === null) {
    throw new Error("useUserProfile must be used inside <UserProfileProvider>");
  }
  return ctx;
}
