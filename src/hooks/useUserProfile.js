/**
 * useUserProfile
 *
 * Reads the shared user profile state from UserProfileContext (single source of
 * truth for Firebase auth fields + MongoDB profile document) so updates from
 * Settings or Edit Profile immediately propagate across Navbar, Profile,
 * Dashboard, Home, and AccountDrawer without a page reload.
 */

"use client";

import { useUserProfileContext } from "@/contexts/UserProfileContext";

export function useUserProfile() {
  return useUserProfileContext();
}

export default useUserProfile;
