import { BuildStackLogo, ThemeToggle } from "@/components/shared";
import NavLinks from "./NavLinks";
import SearchBar, { MobileSearchTrigger } from "./SearchBar";
import AuthButtons from "./AuthButtons";
import MobileMenu from "./MobileMenu";

export default function LandingNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white px-4 py-3 md:px-6 lg:px-8">
      <div className="relative mx-auto flex h-[76px] w-full max-w-[1280px] items-center justify-between gap-2 rounded-2xl border border-neutral-200 bg-white px-3 sm:px-4 md:px-6 shadow-xs">
        <div className="flex min-w-0 shrink-0 items-center gap-3 sm:gap-5 xl:gap-8">
          <BuildStackLogo href="/" size={28} />
          <NavLinks className="hidden md:flex" />
        </div>

        <div className="hidden min-w-0 flex-1 items-center justify-center px-3 xl:flex xl:px-5">
          <SearchBar />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3 md:gap-4">
          <MobileSearchTrigger className="xl:hidden" />
          <ThemeToggle className="h-10 w-10 rounded-full sm:rounded-xl" />

          <AuthButtons variant="desktop" className="hidden xl:flex" />
          <AuthButtons variant="compact" className="hidden sm:flex xl:hidden" />

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
