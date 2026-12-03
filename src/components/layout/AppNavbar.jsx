"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  User,
  Settings,
  Lock,
  LogOut,
  Search,
  ChevronDown,
  Flame,
  Menu,
  X,
  Home,
  Compass,
  LayoutDashboard,
  FileText,
  Bookmark,
} from "lucide-react";
import { BuildStackLogo, ThemeToggle } from "@/components/shared";
import {
  AccountDrawer,
  EditProfileModal,
  ChangePasswordModal,
} from "@/components/profile";
import NotificationBell from "@/components/notifications/NotificationBell";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProfile } from "@/hooks/useUserProfile";

export default function AppNavbar({ onToggleMobileSidebar }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const {
    displayName: profileDisplayName,
    photoURL,
    initials,
    dbProfile,
  } = useUserProfile();

  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const isActive = (href) => {
    if (href === "/home") return pathname === "/home";
    if (href === "/learn") return pathname.startsWith("/learn");
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname === href;
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/search");
    }
  };

  const handleLogout = async () => {
    setProfileDropdownOpen(false);
    try {
      await logout();
      router.push("/");
    } catch (err) {
      console.error("[AppNavbar] Error during logout:", err);
      router.push("/");
    }
  };

  const [avatarError, setAvatarError] = useState(false);
  const displayName = profileDisplayName || user?.displayName || user?.email?.split("@")[0] || "User";
  const fullName = displayName;
  const userInitial = initials || (displayName?.[0] || "U").toUpperCase();
  const userEmail = user?.email || "";
  const avatarImage = (!avatarError && (photoURL || user?.photoURL)) || null;
  const streakDays = dbProfile?.learningStats?.streakDays || 0;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center px-3 sm:px-6 xl:px-10">

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => {
              if (onToggleMobileSidebar) {
                onToggleMobileSidebar();
              } else {
                setMobileNavOpen((prev) => !prev);
              }
            }}
            className={`mr-2 sm:mr-3 rounded-xl p-2 text-neutral-600 hover:bg-neutral-100 ${onToggleMobileSidebar ? "lg:hidden" : "md:hidden"
              }`}
            aria-label="Toggle navigation"
            aria-expanded={!onToggleMobileSidebar ? mobileNavOpen : undefined}
          >
            {mobileNavOpen && !onToggleMobileSidebar ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          {/* Logo */}
          <div className="shrink-0">
            <BuildStackLogo href="/home" size={28} />
          </div>

          {/* Center Navigation */}
          <nav className="ml-8 hidden items-center gap-2 md:flex lg:ml-10">
            <Link
              href="/home"
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${isActive("/home")
                ? "bg-neutral-900 text-white"
                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
            >
              Home
            </Link>

            <Link
              href="/learn"
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${isActive("/learn")
                ? "bg-neutral-900 text-white"
                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
            >
              Learn
            </Link>

            <Link
              href="/dashboard"
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${isActive("/dashboard")
                ? "bg-neutral-900 text-white"
                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
            >
              Dashboard
            </Link>
          </nav>

          {/* Search bar (desktop xl+) */}
          <form
            onSubmit={handleSearchSubmit}
            className="ml-auto hidden items-center xl:flex"
          >
            <div className="flex h-11 w-72 items-center rounded-xl border border-neutral-200 bg-white px-3.5 transition focus-within:border-neutral-400 2xl:w-80">
              <Search className="mr-2.5 h-4 w-4 shrink-0 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search roadmaps, skills, topics..."
                className="w-full bg-transparent text-xs text-neutral-900 outline-none placeholder:text-neutral-400 sm:text-sm"
              />
            </div>
          </form>

          {/* Right Header Controls */}
          <div className="ml-auto xl:ml-4 flex shrink-0 items-center gap-1.5 sm:gap-3 xl:gap-4">
            {/* Compact Search Link (sm to <xl) */}
            <Link
              href="/search"
              aria-label="Search"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-600 transition hover:bg-neutral-50 hover:text-neutral-900 sm:flex sm:h-10 sm:w-10 xl:hidden"
            >
              <Search className="h-4 w-4" />
            </Link>

            {/* Streak Pill */}
            <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-semibold text-neutral-800">
              <Flame className="h-4 w-4 fill-orange-500 text-orange-500" />
              <span>{streakDays}</span>
            </div>

            {/* In-app Notification Bell */}
            <NotificationBell />

            {/* Theme / Light-Dark Toggle Button */}
            <ThemeToggle />

            {/* User Avatar Menu Trigger */}
            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2.5 rounded-xl p-1 transition hover:bg-neutral-50"
                  aria-expanded={profileDropdownOpen}
                  aria-haspopup="menu"
                >
                  {avatarImage ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={avatarImage}
                      alt={displayName}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="h-9 w-9 rounded-full object-cover shadow-xs"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-xs font-bold text-white shadow-xs">
                      {userInitial}
                    </div>
                  )}
                  <span className="hidden text-sm font-semibold text-neutral-900 xl:block">
                    {displayName}
                  </span>
                  <ChevronDown
                    className={`hidden h-4 w-4 text-neutral-400 transition-transform xl:block ${profileDropdownOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-[min(16rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">
                    <div className="border-b border-neutral-100 p-3">
                      <p className="font-bold text-neutral-900 truncate">{fullName}</p>
                      <p className="truncate text-xs text-neutral-500">
                        {userEmail}
                      </p>
                    </div>

                    <div className="space-y-1 py-1">
                      <Link
                        href="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-50 hover:text-neutral-900"
                      >
                        <User className="h-4 w-4 text-neutral-400" />
                        View Profile
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          setAccountDrawerOpen(true);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-50 hover:text-neutral-900"
                      >
                        <Settings className="h-4 w-4 text-neutral-400" />
                        My Account & Stats
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          setEditProfileOpen(true);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-50 hover:text-neutral-900"
                      >
                        <Settings className="h-4 w-4 text-neutral-400" />
                        Edit Profile
                      </button>

                      <Link
                        href="/settings"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-50 hover:text-neutral-900"
                      >
                        <Settings className="h-4 w-4 text-neutral-400" />
                        Settings
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          setChangePasswordOpen(true);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-50 hover:text-neutral-900"
                      >
                        <Lock className="h-4 w-4 text-neutral-400" />
                        Change Password
                      </button>
                    </div>

                    <div className="border-t border-neutral-100 pt-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center justify-center rounded-xl bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800 sm:text-sm"
              >
                Sign In
              </Link>
            )}

          </div>
        </div>

        {/* Built-in Mobile Navigation Drawer for pages without a page sidebar */}
        {!onToggleMobileSidebar && mobileNavOpen && (
          <div className="border-t border-neutral-100 bg-white px-4 py-4 md:hidden">
            <form onSubmit={(e) => { handleSearchSubmit(e); setMobileNavOpen(false); }} className="mb-3">
              <div className="flex h-10 w-full items-center rounded-xl border border-neutral-200 bg-neutral-50 px-3 focus-within:border-neutral-400 focus-within:bg-white">
                <Search className="mr-2 h-4 w-4 shrink-0 text-neutral-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search roadmaps, skills, topics..."
                  className="w-full bg-transparent text-xs text-neutral-900 outline-none placeholder:text-neutral-400"
                />
              </div>
            </form>

            <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile app navigation">
              {[
                { label: "Home", href: "/home", icon: Home },
                { label: "Learn", href: "/learn", icon: Compass },
                { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                { label: "Notes", href: "/notes", icon: FileText },
                { label: "Bookmarks", href: "/learn/bookmarks", icon: Bookmark },
                { label: "Profile", href: "/profile", icon: User },
                { label: "Settings", href: "/settings", icon: Settings },
              ].map(({ label, href, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileNavOpen(false)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${active
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-700 hover:bg-neutral-100"
                      }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Account Slide-Over Drawer */}
      <AccountDrawer
        isOpen={accountDrawerOpen}
        onClose={() => setAccountDrawerOpen(false)}
        onOpenEditProfile={() => setEditProfileOpen(true)}
        onOpenChangePassword={() => setChangePasswordOpen(true)}
      />

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
      />

      {/* Change Password Modal */}
      <ChangePasswordModal
        isOpen={changePasswordOpen}
        onClose={() => setChangePasswordOpen(false)}
      />
    </>
  );
}